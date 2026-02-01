import { useState, useCallback } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase.config";

export interface StorageState {
  loading: boolean;
  error: string | null;
  progress: number;
}

export interface UploadResult {
  url: string;
  path: string;
}

export const useStorage = (path: string) => {
  const [state, setState] = useState<StorageState>({
    loading: false,
    error: null,
    progress: 0,
  });
  const [result, setResult] = useState<UploadResult | null>(null);
  const [url, setUrl] = useState<string | null>(null);

  const upload = useCallback(
    async (file: File): Promise<UploadResult | null> => {
      setState((prev) => ({
        ...prev,
        loading: true,
        error: null,
        progress: 0,
      }));
      setResult(null);

      try {
        const storageRef = ref(storage, path);
        const snapshot = await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(snapshot.ref);

        const uploadResult: UploadResult = {
          url: downloadURL,
          path: path,
        };

        setResult(uploadResult);
        setState((prev) => ({ ...prev, loading: false, progress: 100 }));

        return uploadResult;
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Upload failed";
        setState((prev) => ({ ...prev, loading: false, error: errorMessage }));
        return null;
      }
    },
    [path],
  );

  const get = useCallback(async (): Promise<string | null> => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    setUrl(null);

    try {
      const storageRef = ref(storage, path);
      const downloadURL = await getDownloadURL(storageRef);

      setUrl(downloadURL);
      setState((prev) => ({ ...prev, loading: false }));

      return downloadURL;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to get file";
      setState((prev) => ({ ...prev, loading: false, error: errorMessage }));
      return null;
    }
  }, [path]);

  return {
    upload,
    get,
    ...state,
    result,
    url,
  };
};
