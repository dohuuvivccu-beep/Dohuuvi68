import React, { useState } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { StyleSelector } from './components/StyleSelector';
import { GeneratedImageDisplay } from './components/GeneratedImageDisplay';
import { generateImage } from './services/geminiService';
import { STYLE_OPTIONS } from './constants';

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      } else {
        reject(new Error('Failed to read file as base64 string.'));
      }
    };
    reader.onerror = error => reject(error);
  });
};


const App: React.FC = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedStyleId, setSelectedStyleId] = useState<string>(STYLE_OPTIONS[0].id);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setUploadedFile(file);
    if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
    }
    setImagePreview(URL.createObjectURL(file));
    setGeneratedImageUrl(null);
    setError(null);
  };

  const handleGenerateClick = async () => {
    if (!uploadedFile) {
      setError('Vui lòng tải lên một hình ảnh trước.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl(null);

    try {
      const base64Data = await fileToBase64(uploadedFile);
      const mimeType = uploadedFile.type;
      const selectedStyle = STYLE_OPTIONS.find(s => s.id === selectedStyleId);

      if (!selectedStyle) {
        throw new Error('Kiểu không hợp lệ đã được chọn.');
      }
      
      const resultBase64 = await generateImage(base64Data, mimeType, selectedStyle.prompt);
      setGeneratedImageUrl(`data:image/png;base64,${resultBase64}`);

    } catch (e: unknown) {
        if (e instanceof Error) {
            setError(`Đã xảy ra lỗi: ${e.message}`);
        } else {
            setError('Đã xảy ra một lỗi không xác định.');
        }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-8 flex flex-col items-center">
      <header className="w-full max-w-6xl text-center mb-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-sky-300">
          DOANH NHÂN DÒNG HỌ ĐỖ (ĐẬU) VIỆT NAM
        </h1>
        <p className="mt-2 text-md sm:text-lg text-gray-400">
          Tạo ảnh chân dung doanh nhân đa phong cách với công nghệ AI
        </p>
      </header>

      <main className="w-full max-w-6xl flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Controls */}
          <div className="flex flex-col gap-6 p-6 bg-gray-800 rounded-xl shadow-2xl">
            <div>
                <h2 className="text-lg font-semibold mb-3 text-sky-300">1. Tải Lên Ảnh Của Bạn</h2>
                <ImageUploader onImageUpload={handleImageUpload} previewUrl={imagePreview} />
            </div>
             <div>
                <StyleSelector styles={STYLE_OPTIONS} selectedStyleId={selectedStyleId} onStyleChange={setSelectedStyleId} />
            </div>
             <button
              onClick={handleGenerateClick}
              disabled={isLoading || !uploadedFile}
              className="w-full mt-auto py-3 px-6 bg-sky-600 text-white font-bold text-lg rounded-lg shadow-lg hover:bg-sky-700 transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:shadow-none focus:outline-none focus:ring-4 focus:ring-sky-400 focus:ring-opacity-50 flex items-center justify-center"
            >
                {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Đang xử lý...
                    </>
                ) : 'Tạo Ảnh Ngay!'}
            </button>
          </div>

          {/* Right Column: Display */}
          <div className="p-6 bg-gray-800 rounded-xl shadow-2xl flex items-center justify-center">
             <GeneratedImageDisplay imageUrl={generatedImageUrl} isLoading={isLoading} error={error} />
          </div>
        </div>
      </main>
        <footer className="w-full max-w-6xl text-center mt-8 text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} - Phát triển bởi AI cho cộng đồng Dòng Họ Đỗ (Đậu) Việt Nam.</p>
        </footer>
    </div>
  );
};

export default App;
