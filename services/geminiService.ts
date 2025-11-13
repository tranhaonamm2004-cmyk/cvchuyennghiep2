
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { CVData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY is not set. Please set the environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

const cvDataSchema = {
    type: Type.OBJECT,
    properties: {
        personalInfo: {
            type: Type.OBJECT,
            properties: {
                fullName: { type: Type.STRING, description: "Họ và tên đầy đủ của ứng viên." },
                position: { type: Type.STRING, description: "Vị trí công việc đang ứng tuyển." },
                phone: { type: Type.STRING, description: "Số điện thoại liên hệ." },
                email: { type: Type.STRING, description: "Địa chỉ email." },
                address: { type: Type.STRING, description: "Địa chỉ hiện tại." },
                linkedin: { type: Type.STRING, description: "URL đến trang LinkedIn hoặc portfolio." },
            }
        },
        summary: { type: Type.STRING, description: "Một đoạn tóm tắt về bản thân, mục tiêu nghề nghiệp." },
        experience: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    id: { type: Type.STRING },
                    jobTitle: { type: Type.STRING, description: "Chức danh công việc." },
                    company: { type: Type.STRING, description: "Tên công ty." },
                    location: { type: Type.STRING, description: "Địa điểm làm việc." },
                    startDate: { type: Type.STRING, description: "Ngày bắt đầu, định dạng MM/YYYY." },
                    endDate: { type: Type.STRING, description: "Ngày kết thúc, định dạng MM/YYYY. Ghi 'Hiện tại' nếu vẫn đang làm." },
                    isCurrent: {type: Type.BOOLEAN},
                    description: { type: Type.STRING, description: "Mô tả chi tiết công việc và thành tựu." },
                }
            }
        },
        education: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    id: { type: Type.STRING },
                    degree: { type: Type.STRING, description: "Bằng cấp hoặc chuyên ngành." },
                    institution: { type: Type.STRING, description: "Tên trường học hoặc cơ sở đào tạo." },
                    location: { type: Type.STRING, description: "Địa điểm trường học." },
                    startDate: { type: Type.STRING, description: "Ngày bắt đầu, định dạng MM/YYYY." },
                    endDate: { type: Type.STRING, description: "Ngày kết thúc, định dạng MM/YYYY." },
                    description: { type: Type.STRING, description: "Mô tả thêm về quá trình học (GPA, đề tài...)." },
                }
            }
        },
        skills: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: { 
                    id: { type: Type.STRING },
                    name: { type: Type.STRING, description: "Tên một kỹ năng." } 
                }
            }
        },
        certificates: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    id: { type: Type.STRING },
                    name: { type: Type.STRING, description: "Tên chứng chỉ." },
                    issuer: { type: Type.STRING, description: "Tổ chức cấp." },
                    date: { type: Type.STRING, description: "Ngày cấp, định dạng MM/YYYY." },
                }
            }
        },
        projects: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    id: { type: Type.STRING },
                    name: { type: Type.STRING, description: "Tên dự án." },
                    description: { type: Type.STRING, description: "Mô tả dự án." },
                    link: { type: Type.STRING, description: "Link đến dự án." },
                }
            }
        }
    }
};

export const extractInfoFromCV = async (file: File): Promise<Partial<CVData>> => {
  try {
    const imagePart = await fileToGenerativePart(file);
    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: {
            parts: [
                imagePart,
                { text: "Phân tích hình ảnh CV này và trích xuất thông tin theo cấu trúc JSON được yêu cầu. CV bằng tiếng Việt. Bỏ qua các trường không tìm thấy." }
            ]
        },
        config: {
            responseMimeType: "application/json",
            responseSchema: cvDataSchema,
        }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Lỗi khi trích xuất thông tin từ CV:", error);
    throw new Error("Không thể phân tích CV. Vui lòng thử lại với ảnh rõ nét hơn.");
  }
};

export const extractAndOptimizeCV = async (file: File, jd: string): Promise<Partial<CVData>> => {
    const prompt = `Bạn là một chuyên gia tuyển dụng và viết CV hàng đầu, chuyên về tối ưu hóa CV chuẩn ATS. Nhiệm vụ của bạn là phân tích một file CV (dạng ảnh/pdf) và một Mô tả công việc (JD), sau đó kết hợp thông tin để tạo ra một nội dung CV hoàn toàn mới, được tối ưu hóa.

Mô tả công việc (JD):
---
${jd}
---

Yêu cầu chi tiết:
1.  **Phân tích CV**: Đọc và trích xuất tất cả thông tin quan trọng từ file CV được cung cấp.
2.  **Phân tích JD**: Đọc kỹ JD để xác định các từ khóa, kỹ năng, kinh nghiệm và yêu cầu quan trọng nhất.
3.  **Kết hợp và Viết lại**: Dựa trên thông tin trích xuất từ CV, hãy VIẾT LẠI TOÀN BỘ các mục (Tóm tắt, Kinh nghiệm, Kỹ năng...) để chúng phù hợp một cách hoàn hảo với JD. Cụ thể:
    - **Tóm tắt (summary)**: Viết một đoạn tóm tắt mới, làm nổi bật kinh nghiệm từ CV liên quan trực tiếp đến JD.
    - **Kinh nghiệm (experience)**: Viết lại mô tả cho mỗi công việc để nhấn mạnh các thành tựu và trách nhiệm khớp với JD. Sử dụng động từ mạnh và định lượng hóa kết quả.
    - **Kỹ năng (skills)**: Tạo một danh sách kỹ năng mới bằng cách kết hợp kỹ năng từ CV và các kỹ năng yêu cầu trong JD.
4.  **Kết quả trả về**: Trả về TOÀN BỘ cấu trúc dữ liệu CV đã được trích xuất và tối ưu hóa dưới dạng một đối tượng JSON hợp lệ theo schema. Đảm bảo output của bạn chỉ là đối tượng JSON, không có bất kỳ văn bản, ghi chú hay ký hiệu markdown nào khác.
`;
    try {
        const imagePart = await fileToGenerativePart(file);
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [
                    imagePart,
                    { text: prompt }
                ]
            },
            config: {
                responseMimeType: "application/json",
                responseSchema: cvDataSchema,
            }
        });

        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch (error) {
        console.error("Lỗi khi trích xuất và tối ưu CV:", error);
        throw new Error("Không thể xử lý CV và JD. Vui lòng thử lại.");
    }
};


export const rewriteSection = async (
    sectionName: 'Tóm tắt bản thân' | 'Mô tả kinh nghiệm' | 'Mô tả dự án',
    textToRewrite: string,
    cvData: CVData,
    jd?: string
): Promise<string> => {
    if (!textToRewrite.trim()) {
        return "Vui lòng nhập nội dung trước khi dùng AI viết lại.";
    }

    const prompt = `Bạn là một chuyên gia tuyển dụng và viết CV. Nhiệm vụ của bạn là VIẾT LẠI đoạn văn bản sau cho mục "${sectionName}" trong CV để nó trở nên chuyên nghiệp, súc tích và hấp dẫn hơn.

Yêu cầu:
1.  **Cải thiện văn phong**: Sử dụng các động từ hành động mạnh mẽ, từ ngữ chuyên nghiệp và câu cú mượt mà hơn.
2.  **Bảo toàn thông tin**: TUYỆT ĐỐI không thay đổi thông tin cốt lõi, ý nghĩa chính, hay cấu trúc (ví dụ: các gạch đầu dòng) của văn bản gốc. Không thêm vào các số liệu hoặc thành tích không có trong bản gốc.
3.  **Bám sát ngữ cảnh**: Dựa vào bối cảnh từ toàn bộ CV và JD (nếu có) để chọn từ ngữ cho phù hợp, nhưng không bịa đặt thông tin.
4.  **Kết quả**: Chỉ trả về duy nhất đoạn văn bản đã được viết lại, không thêm bất kỳ lời dẫn, giải thích hay ghi chú nào.

Bối cảnh từ toàn bộ CV:
${JSON.stringify(cvData)}

Mô tả công việc (JD) để tham khảo:
${jd || 'Không có'}

---
ĐOẠN VĂN BẢN GỐC CẦN VIẾT LẠI:
"${textToRewrite}"
---
`;

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        return response.text;
    } catch (error) {
        console.error("Lỗi khi viết lại nội dung với AI:", error);
        throw new Error("Không thể viết lại nội dung lúc này. Vui lòng thử lại.");
    }
};


export const optimizeCVWithJD = async (currentData: CVData, jd: string): Promise<CVData> => {
    const prompt = `Bạn là một chuyên gia tuyển dụng và viết CV hàng đầu, chuyên về tối ưu hóa CV chuẩn ATS. Nhiệm vụ của bạn là phân tích và viết lại toàn bộ nội dung CV được cung cấp dưới dạng JSON để phù hợp một cách hoàn hảo với Mô tả công việc (JD) đi kèm.

Mô tả công việc (JD):
---
${jd}
---

Dữ liệu CV hiện tại (JSON):
---
${JSON.stringify(currentData)}
---

Yêu cầu chi tiết:
1.  **Phân tích sâu**: Đọc kỹ JD để xác định các từ khóa, kỹ năng, kinh nghiệm và yêu cầu quan trọng nhất.
2.  **Viết lại Tóm tắt (summary)**: Tạo một đoạn tóm tắt mới, súc tích và hấp dẫn, làm nổi bật những điểm mạnh và kinh nghiệm của ứng viên liên quan trực tiếp đến các yêu cầu trong JD.
3.  **Tối ưu Kinh nghiệm làm việc (experience)**: Với mỗi mục kinh nghiệm, viết lại phần mô tả (description) để:
    - Sử dụng các động từ hành động mạnh mẽ.
    - Định lượng hóa thành tích (ví dụ: "tăng trưởng 20%", "giảm thời gian xử lý 15%").
    - Tích hợp một cách tự nhiên các từ khóa quan trọng từ JD.
4.  **Tinh chỉnh Kỹ năng (skills)**: Dựa vào kinh nghiệm trong CV, hãy xem xét JD và thêm vào danh sách kỹ năng những kỹ năng quan trọng mà ứng viên có nhưng chưa liệt kê. Giữ lại các kỹ năng hiện có phù hợp.
5.  **Giữ nguyên thông tin cốt lõi**:
    - KHÔNG thay đổi thông tin cá nhân (personalInfo), học vấn (education), chứng chỉ (certificates), hoặc dự án (projects) trừ khi cần chỉnh sửa nhỏ về văn phong cho hấp dẫn hơn mà không sai sự thật.
    - **CỰC KỲ QUAN TRỌNG**: Giữ nguyên tất cả các giá trị \`id\` gốc cho mỗi mục trong các mảng (experience, education, skills, etc.).
6.  **Kết quả trả về**: Trả về TOÀN BỘ cấu trúc dữ liệu CV đã được tối ưu hóa dưới dạng một đối tượng JSON hợp lệ. Đảm bảo output của bạn chỉ là đối tượng JSON, không có bất kỳ văn bản, ghi chú hay ký hiệu markdown nào khác.
`;

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: cvDataSchema,
            }
        });

        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch (error) {
        console.error("Lỗi khi tối ưu CV với JD:", error);
        throw new Error("Không thể tối ưu CV lúc này. Vui lòng thử lại.");
    }
};
