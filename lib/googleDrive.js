// Google Drive API utilities
// Configure your GOOGLE_DRIVE_FOLDER_ID in environment variables

const GOOGLE_DRIVE_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_DRIVE_API_KEY;
const DRIVE_FOLDER_ID = process.env.NEXT_PUBLIC_GOOGLE_DRIVE_FOLDER_ID;

export async function fetchGoogleDriveImages() {
  if (!GOOGLE_DRIVE_API_KEY || !DRIVE_FOLDER_ID) {
    console.warn('Google Drive credentials not configured');
    return [];
  }

  try {
    const query = `'${DRIVE_FOLDER_ID}' in parents and (mimeType='image/jpeg' or mimeType='image/png' or mimeType='image/webp' or mimeType='image/jpg') and trashed=false`;

    const response = await fetch(
      `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(query)}&spaces=drive&fields=files(id,name,mimeType,createdTime,webContentLink,thumbnailLink,size)&orderBy=createdTime desc&key=${GOOGLE_DRIVE_API_KEY}`,
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) {
      throw new Error(`Google Drive API error: ${response.statusText}`);
    }

    const data = await response.json();

    return data.files?.map((file) => ({
      id: file.id,
      name: file.name,
      mimeType: file.mimeType,
      createdTime: file.createdTime,
      downloadUrl: `https://drive.google.com/uc?export=download&id=${file.id}`,
      viewUrl: `https://drive.google.com/uc?id=${file.id}`,
      previewUrl: `https://drive.google.com/thumbnail?id=${file.id}&sz=w400`,
      size: file.size,
    })) || [];
  } catch (error) {
    console.error('Error fetching Google Drive images:', error);
    return [];
  }
}

export function getImageDownloadUrl(fileId) {
  return `https://drive.google.com/uc?export=download&id=${fileId}`;
}

export function getImagePreviewUrl(fileId, size = 'w400') {
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=${size}`;
}
