import { Share } from 'react-native';
import { File, Paths } from 'expo-file-system';
import * as DocumentPicker from 'expo-document-picker';
import * as Sharing from 'expo-sharing';

/**
 * Save the backup as a .json file and open the share sheet so it can go to
 * Drive, Files, email, WhatsApp… Falls back to sharing plain text.
 */
export async function shareBackupFile(json: string): Promise<void> {
  const stamp = new Date().toISOString().slice(0, 10);
  try {
    if (await Sharing.isAvailableAsync()) {
      const file = new File(Paths.cache, `gymforge-respaldo-${stamp}.json`);
      if (file.exists) file.delete();
      file.create();
      await file.write(json);
      await Sharing.shareAsync(file.uri, {
        mimeType: 'application/json',
        dialogTitle: 'Guardar respaldo de GymForge',
        UTI: 'public.json',
      });
      return;
    }
  } catch (e) {
    console.warn('File backup failed, falling back to text', e);
  }
  await Share.share({ message: json });
}

/** Let the user pick a backup file. Returns its text, or null if cancelled. */
export async function pickBackupFile(): Promise<string | null> {
  const res = await DocumentPicker.getDocumentAsync({
    type: ['application/json', 'text/plain', '*/*'],
    copyToCacheDirectory: true,
    multiple: false,
  });
  if (res.canceled || !res.assets?.length) return null;
  return new File(res.assets[0].uri).text();
}
