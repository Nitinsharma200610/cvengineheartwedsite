import {
  Activity, Bell, Bluetooth, CalendarDays, Droplets, Fingerprint,
  Gauge, HeartPulse, History, UserRound, Watch
} from 'lucide-react';

export const heartSlides = [
  { kicker: 'WELCOME TO CVENGINE', line1: 'Your Health,', line2: 'Your Priority.', detail: 'A smarter way to stay connected with your heart health.', visual: 'heart-small' },
  { kicker: 'KNOW YOUR HEART', line1: 'Understand', line2: 'Your Heart.', detail: 'Keep track of your heart health and understand your vital signs.', visual: 'heart-big' },
  { kicker: 'YOUR WEARABLE', line1: 'Your Heart,', line2: 'At A Glance.', detail: 'Check your heart rate and blood oxygen on your HeartMonitor watch, then see them clearly in the app.', visual: 'watch' },
  { kicker: 'REAL-TIME MONITORING', line1: 'Stay Aware.', line2: 'Stay Healthy.', detail: 'Monitor your heart rate and blood oxygen levels with ease.', visual: 'vitals' },
  { kicker: 'HEALTHY EVERYDAY', line1: 'Small Habits.', line2: 'Stronger Heart.', detail: 'Build healthier routines and take care of yourself every day.', visual: 'tiles' },
  { kicker: 'YOUR HEALTH JOURNEY', line1: 'Take Control', line2: 'Of Your Health.', detail: 'Your health journey starts with a simple step.', visual: 'hands' }
];

export const journey = [
  { n:'01', title:'Wear your HeartMonitor', desc:'Keep your wearable ready so you can check your readings whenever you want to keep an eye on your heart health.', icon:Watch, tag:'GET STARTED' },
  { n:'02', title:'Connect with your phone', desc:'Open the app, find your HeartMonitor and connect. The app shows whether your device is connected and ready.', icon:Bluetooth, tag:'EASY CONNECTION' },
  { n:'03', title:'Start a monitoring session', desc:'Follow the on-screen guidance and place your finger correctly on the sensor to begin receiving readings.', icon:Fingerprint, tag:'GET A READING' },
  { n:'04', title:'See your readings clearly', desc:'View your heart rate in BPM and blood oxygen level (SpO₂) together on the live monitoring screen.', icon:Gauge, tag:'LIVE OVERVIEW' },
  { n:'05', title:'Stay aware with alerts', desc:'Use available notification, sound and vibration preferences to stay informed during monitoring.', icon:Bell, tag:'STAY INFORMED' },
  { n:'06', title:'Review your health history', desc:'Return to saved readings in the History section and look back at your previous monitoring sessions.', icon:CalendarDays, tag:'LOOK BACK' }
];

export const features = [
  { icon:HeartPulse, title:'Heart rate at a glance', desc:'See your heart rate in beats per minute (BPM) during a monitoring session, so the reading is easy to find and understand.' },
  { icon:Droplets, title:'Blood oxygen overview', desc:'View your blood oxygen saturation (SpO₂) reading alongside your heart rate in one simple screen.' },
  { icon:Bluetooth, title:'Know your device status', desc:'See when your HeartMonitor is connected and get guidance when you need to connect or reconnect.' },
  { icon:History, title:'Your readings, in one place', desc:'Visit the History screen to review readings saved during earlier monitoring sessions.' },
  { icon:UserRound, title:'A personal health profile', desc:'Keep your age, gender and selected health information together in your profile for easy reference.' },
  { icon:Bell, title:'Alerts that suit you', desc:'Choose your available notification, sound and vibration preferences for monitoring alerts.' }
];

/* TODO: replace this with your real app download link (Play Store / App Store / website) */
export const APP_DOWNLOAD_URL = import.meta.env.VITE_APP_DOWNLOAD_URL;
