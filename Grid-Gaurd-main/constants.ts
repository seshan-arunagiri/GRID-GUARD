
import { DeviceStatus, FaultType } from './types';

export const STATUS_DETAILS: Record<DeviceStatus, { label: string; color: string }> = {
  [DeviceStatus.NORMAL]: { label: 'Normal', color: 'bg-green-500' },
  [DeviceStatus.FAULT]: { label: 'Fault Detected', color: 'bg-red-500' },
  [DeviceStatus.PAUSED]: { label: 'Paused', color: 'bg-yellow-500' },
  [DeviceStatus.ISOLATED]: { label: 'Isolated', color: 'bg-blue-500' },
};

export const FAULT_TYPE_DETAILS: Record<FaultType, { label: string; description: string }> = {
  [FaultType.NONE]: { label: 'None', description: 'System operating under normal conditions.' },
  [FaultType.OPEN_CIRCUIT]: { label: 'Open Circuit / Line Fault', description: 'A break in the electrical circuit has occurred.' },
  [FaultType.SHORT_CIRCUIT]: { label: 'Short Circuit', description: 'An abnormal connection between two nodes of an electric circuit.' },
  [FaultType.LINE_TO_GROUND]: { label: 'Line-to-Ground Fault', description: 'An unintended contact between a conductor and the ground.' },
};

export const MAX_HISTORY_LENGTH = 50;
