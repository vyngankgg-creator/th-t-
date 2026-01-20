
import React, { useState, useCallback, useRef } from 'react';
import Layout from './components/Layout';
import { ALTAR_STYLES } from './constants';
import { AltarStyle } from './types';
import { processAltarImage } from './services/geminiService';

const App: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<AltarStyle>(ALTAR_STYLES[0]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setResultImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage) return;

    setIsProcessing(true);
    setResultImage(null);
    try {
      // Đã nâng cấp lên Gemini 3 Pro trong service
      const result = await processAltarImage(
        selectedImage, 
        selectedStyle.promptSuffix,
        (msg) => setStatusMessage(msg)
      );
      if (result) {
        setResultImage(result);
      }
    } catch (error) {
      console.error(error);
      alert("Đã có lỗi xảy ra. Hãy đảm bảo ảnh của bạn rõ nét và thử lại.");
    } finally {
      setIsProcessing(false);
      setStatusMessage("");
    }
  };

  const downloadImage = () => {
    if (!resultImage) return;
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = `phoi-canh-altarspace-${Date.now()}.png`;
    link.click();
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <section className="text-center mb-12">
          <div className="inline-block bg-amber-100 text-amber-800 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            Nâng cấp: Gemini 3 Pro Image AI
          </div>
          <h2 className="text-4xl font-bold text-stone-800 mb-4">Phối Cảnh Đồ Thờ Chân Thực</h2>
          <p className="text-stone-600 text-lg max-w-2xl mx-auto">
            Hệ thống AI cao cấp giúp giữ nguyên chi tiết sản phẩm của bạn và đặt vào không gian thờ chuyên nghiệp với ánh sáng chuẩn studio.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Input & Settings */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
              <h3 className="text-xl font-semibold text-stone-800 mb-4 flex items-center">
                <i className="fas fa-camera mr-2 text-amber-600"></i> 1. Ảnh sản phẩm gốc
              </h3>
              
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                  selectedImage ? 'border-amber-400 bg-amber-50' : 'border-stone-200 hover:border-amber-300 hover:bg-stone-50'
                }`}
              >
                {selectedImage ? (
                  <div className="relative group">
                    <img src={selectedImage} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-md" />
                    <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-lg transition-opacity">
                      <span className="text-white font-medium">Thay đổi ảnh</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto">
                      <i className="fas fa-image text-2xl text-stone-400"></i>
                    </div>
                    <div>
                      <p className="text-stone-700 font-medium">Tải ảnh sản phẩm</p>
                      <p className="text-xs text-stone-400 mt-1">Ảnh chụp rõ nét, phông nền đơn giản sẽ cho kết quả tốt nhất</p>
                    </div>
                  </div>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  className="hidden" 
                />
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
              <h3 className="text-xl font-semibold text-stone-800 mb-4 flex items-center">
                <i className="fas fa-couch mr-2 text-amber-600"></i> 2. Chọn bối cảnh (Mới)
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {ALTAR_STYLES.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style)}
                    className={`text-left p-3 rounded-xl border-2 transition-all ${
                      selectedStyle.id === style.id 
                      ? 'border-amber-500 bg-amber-50' 
                      : 'border-stone-100 hover:border-stone-200'
                    }`}
                  >
                    <div className="font-bold text-sm text-stone-800">{style.name}</div>
                    <div className="text-[10px] text-stone-500 leading-tight mt-1">{style.description}</div>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!selectedImage || isProcessing}
              className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all flex items-center justify-center space-x-2 ${
                !selectedImage || isProcessing
                ? 'bg-stone-300 text-stone-500 cursor-not-allowed'
                : 'altar-gradient text-white hover:opacity-90 active:scale-[0.98]'
              }`}
            >
              {isProcessing ? (
                <>
                  <i className="fas fa-sparkles fa-spin"></i>
                  <span>Đang dựng phối cảnh Pro...</span>
                </>
              ) : (
                <>
                  <i className="fas fa-wand-magic-sparkles"></i>
                  <span>Tạo ảnh chân thực</span>
                </>
              )}
            </button>
          </div>

          {/* Right Column: Result Display */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 min-h-[500px] flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-stone-800">Bản phối hoàn thiện</h3>
                {resultImage && (
                  <button 
                    onClick={downloadImage}
                    className="bg-amber-100 text-amber-700 px-3 py-1.5 rounded-lg hover:bg-amber-200 font-medium text-sm flex items-center transition"
                  >
                    <i className="fas fa-download mr-1.5"></i> Lưu ảnh 4K
                  </button>
                )}
              </div>

              <div className="flex-grow bg-stone-100 rounded-xl border border-stone-200 flex items-center justify-center overflow-hidden relative group">
                {isProcessing ? (
                  <div className="text-center space-y-6 p-12 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl z-10 max-w-sm mx-auto">
                    <div className="relative w-20 h-20 mx-auto">
                       <div className="absolute inset-0 border-4 border-amber-100 border-t-amber-600 rounded-full animate-spin"></div>
                       <div className="absolute inset-0 flex items-center justify-center">
                         <i className="fas fa-brush text-2xl text-amber-600 animate-pulse"></i>
                       </div>
                    </div>
                    <div>
                      <p className="text-stone-800 font-bold text-lg">{statusMessage}</p>
                      <p className="text-xs text-stone-400 mt-2 leading-relaxed italic">AI đang tính toán đổ bóng và ánh sáng để giữ nguyên độ nét của sản phẩm...</p>
                    </div>
                  </div>
                ) : resultImage ? (
                  <img src={resultImage} alt="Result" className="w-full h-full object-contain" />
                ) : (
                  <div className="text-center p-12 text-stone-300">
                    <div className="w-20 h-20 bg-stone-200 rounded-full flex items-center justify-center mx-auto mb-6">
                      <i className="fas fa-mountain-sun text-4xl"></i>
                    </div>
                    <p className="text-stone-400 font-medium italic">Kéo thả hoặc tải ảnh lên để bắt đầu</p>
                  </div>
                )}
              </div>

              {resultImage && (
                <div className="mt-6 p-4 bg-stone-50 rounded-lg border border-stone-200">
                  <p className="text-[11px] text-stone-500 uppercase font-bold tracking-widest mb-1">Cấu hình xử lý:</p>
                  <div className="flex space-x-4 text-xs text-stone-600">
                    <span className="flex items-center"><i className="fas fa-check-circle text-green-500 mr-1"></i> Khử nhiễu AI</span>
                    <span className="flex items-center"><i className="fas fa-check-circle text-green-500 mr-1"></i> Cân bằng ánh sáng</span>
                    <span className="flex items-center"><i className="fas fa-check-circle text-green-500 mr-1"></i> Giữ nguyên chi tiết gốc</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Feature Highlights */}
        <section className="mt-20 border-t border-stone-200 pt-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-stone-800">Tại sao nên chọn AltarSpace Pro?</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-stone-900 text-amber-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl transform rotate-3">
                <i className="fas fa-fingerprint text-2xl"></i>
              </div>
              <h4 className="font-bold text-xl text-stone-800 mb-3">Bảo toàn nguyên gốc</h4>
              <p className="text-stone-500 text-sm leading-relaxed">Chúng tôi sử dụng thuật toán AI đặc biệt để đảm bảo sản phẩm của bạn không bị biến dạng hay thay đổi màu sắc khi phối cảnh.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-stone-900 text-amber-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl transform -rotate-3">
                <i className="fas fa-lightbulb text-2xl"></i>
              </div>
              <h4 className="font-bold text-xl text-stone-800 mb-3">Ánh sáng Động</h4>
              <p className="text-stone-500 text-sm leading-relaxed">AI tự động phân tích hướng sáng trong bối cảnh và tạo bóng đổ tương ứng cho sản phẩm, mang lại chiều sâu như thật.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-stone-900 text-amber-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl transform rotate-6">
                <i className="fas fa-expand-arrows-alt text-2xl"></i>
              </div>
              <h4 className="font-bold text-xl text-stone-800 mb-3">Phù hợp mọi kích cỡ</h4>
              <p className="text-stone-500 text-sm leading-relaxed">Từ bộ đồ thờ nhỏ đến án gian lớn, AI đều có khả năng cân chỉnh tỉ lệ để tạo nên một tổng thể hài hòa nhất.</p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default App;
