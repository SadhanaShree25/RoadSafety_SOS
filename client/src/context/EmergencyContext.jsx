import { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { sosApi } from '../services/api';
import { useAuth } from './AuthContext';

const EmergencyContext = createContext(null);

export function EmergencyProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [activeAlert, setActiveAlert] = useState(null);
  const [detectionModal, setDetectionModal] = useState(null);
  const [offlineMode, setOfflineMode] = useState(!navigator.onLine);
  const [sosModal, setSosModal] = useState({ open: false });
  const [toast, setToast] = useState('');
  const countdownRef = useRef(null);
  const toastTimer = useRef(null);

  const showToast = useCallback((msg, ms = 3500) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), ms);
  }, []);

  const openSosModal = useCallback((data, type) => {
    setSosModal({
      open: true,
      alert: data.alert,
      offline: data.offline,
      message: data.message,
      type: type || data.alert?.type || 'manual',
    });
  }, []);

  const closeSosModal = useCallback(() => {
    setSosModal({ open: false });
  }, []);

  useEffect(() => {
    const sync = () => setOfflineMode(!navigator.onLine);
    sync();
    window.addEventListener('online', sync);
    window.addEventListener('offline', sync);
    return () => {
      window.removeEventListener('online', sync);
      window.removeEventListener('offline', sync);
    };
  }, []);

  const getLocation = () =>
    new Promise((resolve, reject) => {
      if (!navigator.geolocation) return reject(new Error('Geolocation unavailable'));
      navigator.geolocation.getCurrentPosition(
        (pos) =>
          resolve({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
          }),
        reject,
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
      );
    });

  const triggerSOS = useCallback(
    async (type = 'manual', severity = 'unknown') => {
      showToast('Getting your location...');

      const loc = await getLocation().catch(() => {
        showToast('GPS unavailable — using demo location (Chennai)');
        return {
          latitude: 12.9915,
          longitude: 80.2337,
          accuracy: 0,
        };
      });

      const payload = {
        ...loc,
        type,
        severity,
        address: `${loc.latitude.toFixed(5)}, ${loc.longitude.toFixed(5)}`,
      };

      let result;

      if (!navigator.onLine || offlineMode) {
        const contacts = JSON.parse(localStorage.getItem('roadsos_offline_contacts') || '[]');
        localStorage.setItem(
          'roadsos_offline_alert',
          JSON.stringify({ ...payload, timestamp: new Date().toISOString() })
        );
        if (isAuthenticated) {
          try {
            const { data } = await sosApi.offline({ ...payload, contacts });
            setActiveAlert(data.alert);
            result = { ...data, alert: { ...data.alert, type: 'offline' }, offline: true };
          } catch {
            result = null;
          }
        }
        if (!result) {
          result = {
            offline: true,
            alert: { ...payload, type: 'offline' },
            message: 'Offline emergency mode — location saved on your phone',
          };
        }
      } else if (isAuthenticated) {
        try {
          const { data } = await sosApi.trigger(payload);
          setActiveAlert(data.alert);
          localStorage.setItem('roadsos_share_token', data.alert.shareToken);
          result = { ...data, alert: { ...data.alert, type } };
        } catch (err) {
          showToast('Server error — saved locally');
          result = {
            alert: { ...payload, type },
            message: 'Could not reach server. Location captured on device.',
          };
        }
      } else {
        result = { alert: { ...payload, type }, message: 'Please log in to save alert to cloud' };
      }

      openSosModal(result, type);
      showToast('SOS sent! See details below.');
      return result;
    },
    [isAuthenticated, offlineMode, openSosModal, showToast]
  );

  const startAccidentCountdown = useCallback(
    (detectionData) => {
      showToast('Accident detected! 10 second countdown started');
      setDetectionModal({ seconds: 10, detection: detectionData });

      countdownRef.current = setInterval(() => {
        setDetectionModal((m) => {
          if (!m) return null;
          const next = m.seconds - 1;
          if (next <= 0) {
            clearInterval(countdownRef.current);
            setTimeout(() => triggerSOS('auto_detection', 'severe'), 100);
            return null;
          }
          return { ...m, seconds: next };
        });
      }, 1000);
    },
    [triggerSOS, showToast]
  );

  const cancelDetection = useCallback(() => {
    if (countdownRef.current) clearInterval(countdownRef.current);
    setDetectionModal(null);
    showToast('Alert cancelled — you are marked as OK');
  }, [showToast]);

  const confirmAccidentSOS = useCallback(() => {
    if (countdownRef.current) clearInterval(countdownRef.current);
    setDetectionModal(null);
    triggerSOS('auto_detection', 'severe');
  }, [triggerSOS]);

  const simulateAccident = useCallback(async () => {
    const metrics = {
      speedBefore: 65,
      speedAfter: 8,
      accelX: 12,
      accelY: -18,
      gyroZ: 220,
      impactForce: 45,
      source: 'simulation',
    };
    try {
      if (isAuthenticated) {
        const { data } = await sosApi.detect(metrics);
        if (data.detected) {
          startAccidentCountdown(data);
          return data;
        }
      }
    } catch {
      /* fallback */
    }
    startAccidentCountdown({
      detected: true,
      confidence: 94,
      reason: 'Sudden impact detected (demo simulation)',
      metrics,
    });
    return metrics;
  }, [isAuthenticated, startAccidentCountdown]);

  return (
    <EmergencyContext.Provider
      value={{
        activeAlert,
        setActiveAlert,
        detectionModal,
        offlineMode,
        triggerSOS,
        simulateAccident,
        cancelDetection,
        confirmAccidentSOS,
        getLocation,
        sosModal,
        closeSosModal,
        toast,
        showToast,
      }}
    >
      {children}
    </EmergencyContext.Provider>
  );
}

export const useEmergency = () => useContext(EmergencyContext);
