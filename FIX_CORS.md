# Fixing 3D Gallery Images (CORS Issues)

The 3D Gallery component uses WebGL to render images. For security reasons, WebGL requires images hosted on external servers (like Firebase Storage) to have specific Cross-Origin Resource Sharing (CORS) headers.

By default, Firebase Storage **blocks** these requests, which causes the "Could not load image" error you saw.

## The Fix

You need to tell Firebase that it is safe to serve images to your website.

### Step 1: Create a CORS configuration file
Create a file named `cors.json` on your computer with the following content:

```json
[
  {
    "origin": ["*"],
    "method": ["GET"],
    "maxAgeSeconds": 3600
  }
]
```

### Step 2: Apply the configuration
You need to use the `gsutil` tool (part of Google Cloud SDK) to apply this to your bucket.

1. **Open your terminal**.
2. **Login** to Google Cloud (if you haven't):
   ```bash
   gcloud auth login
   ```
3. **Find your storage bucket URL**. It usually looks like `gs://<project-id>.firebasestorage.app` or `gs://<project-id>.appspot.com`. Check your `src/firebase/config.ts` or Firebase Console.
   
   *Based on your error, your bucket seems to be: `gs://bharadwaj-cd9a7.firebasestorage.app` (or similar).*

4. **Run the command**:
   ```bash
   gsutil cors set cors.json gs://bharadwaj-cd9a7.firebasestorage.app
   ```
   *(Replace the bucket URL with your actual one if different)*

### Step 3: Verify
Refresh your website. The 3D gallery should now load the images correctly!

## Immediate Solution (Already Applied)
I have added an **Error Boundary** to your application. 
- If the 3D gallery fails to load images (due to CORS), it will **automatically fall back** to a standard 2D grid gallery so your users don't see a crash/white screen.
