import ReactFlow, {
  Edge,
  Node,
} from 'react-flow-renderer';
export const SEX_TYPES = {
  MALE: 1,
  FEMALE: 0
}
const FamilyName = 'Phạm'
const centerX = window.innerWidth / 2;

const initialNodes: Node[] = [
  {
    id: 'dragon-left',
    type: 'imageNode',
    data: { src: '/images/longleft.png', alt: 'Rồng trái' },
    position: { x: centerX - 500, y: -574 },
  },
  {
    id: 'cuonthu',
    type: 'imageNode',
    data: { src: '/images/cuonthu.png', alt: 'Cuốn thư' },
    position: { x: centerX, y: -574 },
  },
  {
    id: 'dragon-right',
    type: 'imageNode',
    data: { src: '/images/longright.png', alt: 'Rồng phải' },
    position: { x: centerX + 1100, y: -574 },
  },
  { id: 'thuyto', data: { label: '', sex: SEX_TYPES.MALE, first_name: 'Thủy Tổ' }, position: { x: 0, y: 0 } },

  { id: '00A', data: { label: '?', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '00B', data: { label: '?', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '00C', data: { label: '?', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },

  { id: '0A', data: { label: '?', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  //trung ton
  { id: '0B1', data: { label: '?', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '0B2', data: { label: 'Hiệng', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },


  //tiểu tôn
  { id: '0C1', data: { label: '?', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '0C2', data: { label: 'Tố', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  
 /// ==============end doi 00

  { id: '1A1', data: { label: 'Phơng', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '1A2', data: { label: 'Tráng', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  
  // trung ton
  { id: '1B0', data: { label: 'Viên', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '1B1', data: { label: 'Hiệng', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '1B2', data: { label: 'Mỹ', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '1B3', data: { label: 'Liên', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '1B4', data: { label: 'Bường', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  // tieu ton
  { id: '1C1', data: { label: 'Lẫy', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '1C2', data: { label: 'Hia', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '1C3', data: { label: 'Dơn', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
 

  //===============

  { id: '2A0', data: { label: 'Tam', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '2A1', data: { label: 'Tính', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '2A2', data: { label: 'Khương ', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '2A3', data: { label: 'Yêm', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '2A4', data: { label: '?', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '2A5', data: { label: 'Phác', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },


  //trung ton
  { id: '2B0', data: { label: 'Long', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '2B1', data: { label: 'Công', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '2B2', data: { label: 'Chế', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '2B3', data: { label: 'Tính', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '2B4', data: { label: 'Tơn', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '2B5', data: { label: 'Tùng', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '2B6', data: { label: 'Mựu', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '2B7', data: { label: 'Thước', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '2B8', data: { label: 'Đài', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '2B9', data: { label: 'Điều', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '2B10', data: { label: 'Tính', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },

  //tieuton
  { id: '2C1', data: { label: 'Tùy', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '2C2', data: { label: 'Lữ', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '2C3', data: { label: 'Phưng', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '2C4', data: { label: 'Niêm', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '2C5', data: { label: 'Tố', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '2C6', data: { label: 'Vy', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },


//=======================END DOI 2
 { id: '3A7', data: { label: 'Thân', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
 { id: '3A8', data: { label: 'Sáu ', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
 { id: '3A9', data: { label: 'Tư', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
 { id: '3A10', data: { label: '?', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
 { id: '3A11', data: { label: '?', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
 { id: '3A12', data: { label: '?', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '3A1', data: { label: 'Tý', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '3A2', data: { label: 'Hạnh ', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '3A3', data: { label: 'Tâm', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '3A4', data: { label: 'Lương', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '3A5', data: { label: 'Phương', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },


 //trung ton
  { id: '3B0', data: { label: 'Lan', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '3B1', data: { label: 'Vận', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '3B2', data: { label: 'Minh', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '3B3', data: { label: 'Xuân', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '3B4', data: { label: 'Ất', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '3B5', data: { label: 'Xuân', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '3B6', data: { label: 'Sâm', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '3B7', data: { label: 'Hậu', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '3B8', data: { label: 'Vinh', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '3B9', data: { label: 'Tân', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '3B10', data: { label: 'Thắng', sex: SEX_TYPES.MALE, first_name: "Phạm Tất" }, position: { x: 0, y: 0 } },
  { id: '3B11', data: { label: 'Mai', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '3B12', data: { label: 'Hường', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '3B13', data: { label: 'Mậu', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },


  //tieu ton
   { id: '3C1', data: { label: 'Biểu', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '3C2', data: { label: 'Tùy', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '3C3', data: { label: 'Em', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '3C4', data: { label: 'Kía', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
   { id: '3C5', data: { label: 'Lữ', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '3C6', data: { label: 'Trung', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '3C7', data: { label: 'Năm', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },

   { id: '3C8', data: { label: 'Mai', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '3C9', data: { label: 'Sang', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '3C10', data: { label: 'Thiện', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '3C11', data: { label: 'NHã', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '3C12', data: { label: 'Tùng', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
// ============END DOI 3

  { id: '4A1', data: { label: 'Thành', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '4A2', data: { label: 'Thuý', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '4A3', data: { label: 'Thủy', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '4A4', data: { label: 'Tư', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '4A5', data: { label: 'Tuyết', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '4A6', data: { label: 'Tài', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '4A7', data: { label: 'Dần', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '4A8', data: { label: 'Thu', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '4A9', data: { label: 'Hiền', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '4A10', data: { label: 'Lương', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '4A11', data: { label: 'An', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '4A12', data: { label: 'Nhàn', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '4A13', data: { label: 'Bảy', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },


  //trung tôn
  { id: '4B01', data: { label: 'Hương', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '4B02', data: { label: 'Hoa', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
   { id: '4B03', data: { label: 'Lâm', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '4B04', data: { label: 'Hải', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '4B05', data: { label: 'Quyết', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '4B06', data: { label: 'Tâm', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '4B07', data: { label: 'Lý', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },

   { id: '4B1', data: { label: 'Bình', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '4B2', data: { label: 'An', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '4B3', data: { label: 'Thanh', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
   { id: '4B4', data: { label: 'Hương', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
   { id: '4B5', data: { label: 'Hoa', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },

   { id: '4B6', data: { label: 'Thái', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
   { id: '4B7', data: { label: 'Lan', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
   { id: '4B8', data: { label: 'Hồng', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '4B9', data: { label: 'Hà', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '4B10', data: { label: 'Hằng', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
   { id: '4B11', data: { label: 'Hải', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '4B12', data: { label: 'Trường', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '4B13', data: { label: 'Kỳ', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '4B14', data: { label: 'Tám', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },

   { id: '4B15', data: { label: 'Giang', sex: SEX_TYPES.MALE, first_name: "Phạm Đức" }, position: { x: 0, y: 0 } },
   { id: '4B16', data: { label: 'Hạnh', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
   { id: '4B17', data: { label: 'Lương', sex: SEX_TYPES.MALE, first_name: "Phạm Đức" }, position: { x: 0, y: 0 } },
   { id: '4B18', data: { label: 'Duyên', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },

   { id: '4B19', data: { label: 'Huyền', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
   { id: '4B20', data: { label: 'Toàn', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },

   { id: '4B21', data: { label: 'Tâm', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
   { id: '4B22', data: { label: 'Sự', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },

   { id: '4B23', data: { label: 'Ái', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '4B24', data: { label: 'Thủy', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
   { id: '4B25', data: { label: 'Ngân', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
   { id: '4B26', data: { label: 'Hoa', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
   { id: '4B27', data: { label: 'Sơn', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
   { id: '4B28', data: { label: 'Trà', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },

   //tieuton
  { id: '4C1', data: { label: 'Tân', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '4C2', data: { label: 'Toàn', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '4C3', data: { label: 'Tiến', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '4C4', data: { label: 'Tín', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '4C5', data: { label: 'Toàn', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '4C6', data: { label: 'Thắng', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '4C7', data: { label: 'Sơ', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },

  { id: '4C8', data: { label: 'Sơ', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '4C9', data: { label: 'Sơ', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '4C10', data: { label: 'Ân', sex: SEX_TYPES.MALE, first_name: 'Phạm Ngọc' }, position: { x: 0, y: 0 } },
  { id: '4C11', data: { label: 'Mân', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },

  { id: '4C12', data: { label: 'Kính', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '4C13', data: { label: 'Mến', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '4C14', data: { label: 'Thảo', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },

  { id: '4C15', data: { label: 'Sang', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '4C16', data: { label: 'Hường', sex: SEX_TYPES.MALE, first_name: "Phạm Xuân" }, position: { x: 0, y: 0 } },
  { id: '4C17', data: { label: 'Minh', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '4C18', data: { label: 'Thái', sex: SEX_TYPES.MALE, first_name: "Phạm Hồng" }, position: { x: 0, y: 0 } },

  { id: '4C19', data: { label: 'Hồng', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '4C20', data: { label: 'Ất', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '4C21', data: { label: 'Tiến', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '4C22', data: { label: 'Nhương', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '4C23', data: { label: 'Huê', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '4C24', data: { label: 'Hợi', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },

// END DOI 4

  { id: '5A1', data: { label: 'Dung', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5A2', data: { label: 'Khánh', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5A3', data: { label: 'Thanh', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5A4', data: { label: 'Hương', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },

  { id: '5A5', data: { label: 'Hùng', sex: SEX_TYPES.FEMALE, first_name: 'Phạm Mạnh' }, position: { x: 0, y: 0 } },
  { id: '5A6', data: { label: 'Anh', sex: SEX_TYPES.FEMALE, first_name: 'Phạm Thảo' }, position: { x: 0, y: 0 } },

  { id: '5A7', data: { label: 'Hân', sex: SEX_TYPES.FEMALE, first_name: 'Phạm Ngọc' }, position: { x: 0, y: 0 } },

  { id: '5A8', data: { label: 'Thuận', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5A9', data: { label: 'Thịnh', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5A10', data: { label: 'Nguyên', sex: SEX_TYPES.MALE, first_name: 'Phạm Trọng' }, position: { x: 0, y: 0 } },
  { id: '5A11', data: { label: 'Long', sex: SEX_TYPES.MALE, first_name: 'Phạm Bảo' }, position: { x: 0, y: 0 } },


  //trung ton
  { id: '5B0', data: { label: 'Ly', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5B1', data: { label: 'Cường', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5B2', data: { label: 'Mạnh', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5B3', data: { label: 'Minh', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },

  { id: '5B4', data: { label: 'Phúc', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5B5', data: { label: 'Cúc', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5B6', data: { label: 'Lộc', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },

  { id: '5B7', data: { label: 'Vương', sex: SEX_TYPES.MALE, first_name: "Phạm Quốc" }, position: { x: 0, y: 0 } },
  { id: '5B8', data: { label: 'Việt', sex: SEX_TYPES.MALE, first_name: "Phạm Quốc" }, position: { x: 0, y: 0 } },
//nhanh2
  { id: '5B9', data: { label: 'Hùng', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5B10', data: { label: 'Huyền', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5B11', data: { label: 'Trinh', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5B12', data: { label: 'Ninh', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5B13', data: { label: 'Mai', sex: SEX_TYPES.FEMALE}, position: { x: 0, y: 0 } },
  { id: '5B14', data: { label: 'Minh', sex: SEX_TYPES.MALE, first_name: "Phạm Quốc" }, position: { x: 0, y: 0 } },
  { id: '5B15', data: { label: 'Tuấn', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5B16', data: { label: 'Thảo', sex: SEX_TYPES.FEMALE, first_name: "Phạm Phương" }, position: { x: 0, y: 0 } },
  { id: '5B17', data: { label: 'Huyền', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5B18', data: { label: 'Linh', sex: SEX_TYPES.FEMALE, first_name: "Phạm Thị Phương" }, position: { x: 0, y: 0 } },
  { id: '5B19', data: { label: 'Thủy', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5B20', data: { label: 'Thúy', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5B21', data: { label: 'Hương', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5B22', data: { label: 'Dung', sex: SEX_TYPES.FEMALE, first_name: "Phạm Thị Kim" }, position: { x: 0, y: 0 } },
  { id: '5B23', data: { label: 'Ý', sex: SEX_TYPES.FEMALE, first_name: "Phạm Như" }, position: { x: 0, y: 0 } },
  { id: '5B24', data: { label: 'Đạt', sex: SEX_TYPES.MALE, first_name: "Phạm Quốc" }, position: { x: 0, y: 0 } },
  { id: '5B25', data: { label: 'An', sex: SEX_TYPES.FEMALE, first_name: "Phạm Hoài" }, position: { x: 0, y: 0 } },
  { id: '5B26', data: { label: 'Phú', sex: SEX_TYPES.MALE, first_name: "Phạm Đức" }, position: { x: 0, y: 0 } },
  { id: '5B27', data: { label: 'Quí', sex: SEX_TYPES.MALE, first_name: "Phạm Đức" }, position: { x: 0, y: 0 } },
  { id: '5B28', data: { label: 'Quân', sex: SEX_TYPES.MALE, first_name: "Phạm Đức" }, position: { x: 0, y: 0 } },
  { id: '5B29', data: { label: 'Trúc', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5B30', data: { label: 'Lộc', sex: SEX_TYPES.MALE, first_name: "Phạm Bảo" }, position: { x: 0, y: 0 } },
  { id: '5B31', data: { label: 'Hân', sex: SEX_TYPES.FEMALE, first_name: "Phạm Khả" }, position: { x: 0, y: 0 } },
  { id: '5B32', data: { label: 'Cường', sex: SEX_TYPES.MALE, first_name: "Phạm Cao" }, position: { x: 0, y: 0 } },
  { id: '5B33', data: { label: 'Công', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5B34', data: { label: 'Trung', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5B35', data: { label: 'Phượng', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5B36', data: { label: 'Quỳnh', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5B37', data: { label: 'Ngọc', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5B38', data: { label: 'Giang', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5B39', data: { label: 'Hạnh', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5B40', data: { label: 'Đồng', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5B41', data: { label: 'Minh', sex: SEX_TYPES.MALE, first_name: "Phạm Nhật" }, position: { x: 0, y: 0 } },


  //tieu ton
  { id: '5C1', data: { label: 'Nam', sex: SEX_TYPES.MALE, first_name: "Phạm Thanh" }, position: { x: 0, y: 0 } },
  { id: '5C2', data: { label: 'Liên', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5C3', data: { label: 'Hải', sex: SEX_TYPES.MALE, first_name: "Phạm Thanh" }, position: { x: 0, y: 0 } },
  { id: '5C4', data: { label: 'Hoàng', sex: SEX_TYPES.MALE, first_name: "Phạm Thanh" }, position: { x: 0, y: 0 } },

  { id: '5C5', data: { label: 'Ánh', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5C6', data: { label: 'Ái', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5C7', data: { label: 'Vân', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5C8', data: { label: 'Kiều', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5C9', data: { label: 'Trang', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },

  { id: '5C11', data: { label: 'Loan', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '5C12', data: { label: 'Tuấn', sex: SEX_TYPES.MALE, first_name: "Phạm Anh" }, position: { x: 0, y: 0 } },
  { id: '5C13', data: { label: 'Tú', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5C14', data: { label: 'Tài', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5C15', data: { label: 'Tình', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '5C16', data: { label: 'Tuyên', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },

  { id: '5C17', data: { label: 'Đức', sex: SEX_TYPES.MALE, first_name: "Phạm Anh" }, position: { x: 0, y: 0 } },
  { id: '5C18', data: { label: 'Linh', sex: SEX_TYPES.MALE, first_name: "Phạm Anh" }, position: { x: 0, y: 0 } },
  { id: '5C19', data: { label: 'Vinh', sex: SEX_TYPES.MALE, first_name: "Phạm Anh" }, position: { x: 0, y: 0 } },
  { id: '5C20', data: { label: 'Ngọc', sex: SEX_TYPES.FEMALE}, position: { x: 0, y: 0 } },

{ id: '5C21', data: { label: 'Trọng', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
{ id: '5C22', data: { label: 'Tài', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
{ id: '5C23', data: { label: 'Tính', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
{ id: '5C24', data: { label: 'Tâm', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },

{ id: '5C25', data: { label: 'Quang', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
{ id: '5C26', data: { label: 'Dung', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
{ id: '5C27', data: { label: 'Hùng', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
{ id: '5C28', data: { label: 'Nhung', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },

{ id: '5C29', data: { label: 'Thinh', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
{ id: '5C30', data: { label: 'Quyết', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
{ id: '5C31', data: { label: 'Thắng', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
{ id: '5C32', data: { label: 'Cảnh', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
{ id: '5C33', data: { label: 'Thanh', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
{ id: '5C34', data: { label: 'Chương', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
{ id: '5C35', data: { label: 'Bảy', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
{ id: '5C36', data: { label: 'Tám', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },

{ id: '5C37', data: { label: 'Hiền', sex: SEX_TYPES.MALE, first_name: "Phạm Xuân" }, position: { x: 0, y: 0 } },
{ id: '5C38', data: { label: 'Hòa', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
{ id: '5C39', data: { label: 'Hóa', sex: SEX_TYPES.MALE, first_name: "Phạm Xuân" }, position: { x: 0, y: 0 } },

{ id: '5C40', data: { label: 'Thắm', sex: SEX_TYPES.FEMALE,first_name: "Phạm Hồng" }, position: { x: 0, y: 0 } },
{ id: '5C41', data: { label: 'Tình', sex: SEX_TYPES.MALE, first_name: "Phạm Xuân" }, position: { x: 0, y: 0 } },

// ===============END DOI 5

  { id: '6A1', data: { label: 'Sơn', sex: SEX_TYPES.MALE, first_name: 'Phạm Hải' }, position: { x: 0, y: 0 } },
  { id: '6A2', data: { label: 'Tiến', sex: SEX_TYPES.MALE, first_name: 'Phạm Minh' }, position: { x: 0, y: 0 } },

  // trung ton
 { id: '6B1', data: { label: 'Anh', sex: SEX_TYPES.MALE, first_name: "Phạm Nhật" }, position: { x: 0, y: 0 } },

 // thieu thong tin ben chu susu
  { id: '6B2', data: { label: 'Khánh', sex: SEX_TYPES.FEMALE, first_name: "Phạm Lê Ngọc" }, position: { x: 0, y: 0 } },
  { id: '6B3', data: { label: 'Trâm', sex: SEX_TYPES.FEMALE, first_name: "Phạm Lê Ngọc" }, position: { x: 0, y: 0 } },
  { id: '6B4', data: { label: 'Hân', sex: SEX_TYPES.FEMALE, first_name: "Phạm Lê Ngọc" }, position: { x: 0, y: 0 } },
  { id: '6B5', data: { label: 'Vi', sex: SEX_TYPES.FEMALE, first_name: "Phạm Nguyễn Lâm" }, position: { x: 0, y: 0 } },
  { id: '6B6', data: { label: 'Quốc', sex: SEX_TYPES.MALE, first_name: "Phạm Nguyễn Bảo" }, position: { x: 0, y: 0 } },
  { id: '6B7', data: { label: 'Khánh', sex: SEX_TYPES.FEMALE, first_name: "Phạm Gia" }, position: { x: 0, y: 0 } },
  { id: '6B8', data: { label: 'Thành', sex: SEX_TYPES.MALE, first_name: "Phạm Chí" }, position: { x: 0, y: 0 } },
  { id: '6B9', data: { label: 'Phú', sex: SEX_TYPES.MALE, first_name: "Phạm Thiên" }, position: { x: 0, y: 0 } },

  //tieu ton
  { id: '6C1', data: { label: 'Thương', sex: SEX_TYPES.FEMALE, first_name: 'Phạm Hoài' }, position: { x: 0, y: 0 } },
  { id: '6C2', data: { label: 'Trai', sex: SEX_TYPES.MALE, first_name: 'Phạm Ngọc' }, position: { x: 0, y: 0 } },
  { id: '6C3', data: { label: 'Huy', sex: SEX_TYPES.MALE, first_name: 'Phạm An' }, position: { x: 0, y: 0 } },
  { id: '6C4', data: { label: 'Nhật', sex: SEX_TYPES.MALE, first_name: 'Phạm Anh' }, position: { x: 0, y: 0 } },
  { id: '6C5', data: { label: 'Thư', sex: SEX_TYPES.FEMALE, first_name: 'Phạm Anh' }, position: { x: 0, y: 0 } },
  { id: '6C6', data: { label: 'Quỳnh', sex: SEX_TYPES.FEMALE, first_name: 'Phạm Như' }, position: { x: 0, y: 0 } },
  { id: '6C7', data: { label: 'Uyên', sex: SEX_TYPES.FEMALE, first_name: 'Phạm H Nhã' }, position: { x: 0, y: 0 } },
  { id: '6C8', data: { label: 'Uyên', sex: SEX_TYPES.FEMALE, first_name: 'Phạm Tố' }, position: { x: 0, y: 0 } },
  { id: '6C9', data: { label: 'Huyền', sex: SEX_TYPES.FEMALE, first_name: 'Phạm Thanh' }, position: { x: 0, y: 0 } },
  { id: '6C10', data: { label: 'Đan', sex: SEX_TYPES.FEMALE, first_name: 'Phạm Tuệ' }, position: { x: 0, y: 0 } },
  { id: '6C11', data: { label: 'Hào', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '6C12', data: { label: 'Quang', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '6C13', data: { label: 'Chung', sex: SEX_TYPES.MALE, }, position: { x: 0, y: 0 } },
  { id: '6C14', data: { label: 'Phú', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '6C15', data: { label: 'Quân', sex: SEX_TYPES.MALE, first_name: "Phạm Hồng" }, position: { x: 0, y: 0 } },
  { id: '6C16', data: { label: 'Lực', sex: SEX_TYPES.MALE,  }, position: { x: 0, y: 0 } },
  { id: '6C17', data: { label: 'Công', sex: SEX_TYPES.MALE, first_name: 'Phạm Thành' }, position: { x: 0, y: 0 } },
  { id: '6C18', data: { label: 'Danh', sex: SEX_TYPES.MALE, first_name: 'Phạm Thành' }, position: { x: 0, y: 0 } },
  { id: '6C19', data: { label: 'Nam', sex: SEX_TYPES.MALE, first_name: 'Phạm Hoài' }, position: { x: 0, y: 0 } },
  { id: '6C20', data: { label: 'Thảo', sex: SEX_TYPES.FEMALE, first_name: 'Phạm Phương' }, position: { x: 0, y: 0 } },
  { id: '6C21', data: { label: 'Thư', sex: SEX_TYPES.FEMALE, first_name: 'Phạm N Anh' }, position: { x: 0, y: 0 } },
  { id: '6C22', data: { label: 'Kiệt', sex: SEX_TYPES.MALE, first_name: 'Phạm N Nhân' }, position: { x: 0, y: 0 } },

  { id: '6C23', data: { label: 'Bảo', sex: SEX_TYPES.MALE, first_name: 'Phạm Gia' }, position: { x: 0, y: 0 } },
  { id: '6C24', data: { label: 'Tuệ Nhi', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '6C25', data: { label: 'Duy', sex: SEX_TYPES.MALE, first_name: 'Phạm Tài' }, position: { x: 0, y: 0 } },
  { id: '6C26', data: { label: 'Như', sex: SEX_TYPES.FEMALE}, position: { x: 0, y: 0 } },
  { id: '6C27', data: { label: 'Đăng', sex: SEX_TYPES.MALE, first_name: 'Phạm Hải' }, position: { x: 0, y: 0 } },
  { id: '6C28', data: { label: 'Yến', sex: SEX_TYPES.FEMALE, first_name: 'Phạm Hải' }, position: { x: 0, y: 0 } },
  { id: '6C29', data: { label: 'Quân', sex: SEX_TYPES.MALE, first_name: 'Phạm Hải' }, position: { x: 0, y: 0 } },
  { id: '6C30', data: { label: 'Kiệt', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '6C31', data: { label: 'Khánh', sex: SEX_TYPES.FEMALE, first_name: 'Phạm Vân' }, position: { x: 0, y: 0 } },
  { id: '6C32', data: { label: 'Dũng', sex: SEX_TYPES.MALE, first_name: 'Phạm Tiến' }, position: { x: 0, y: 0 } },
  { id: '6C33', data: { label: 'Diệp', sex: SEX_TYPES.FEMALE, first_name: 'Phạm Thị Ngọc' }, position: { x: 0, y: 0 } },
  { id: '6C34', data: { label: 'Tuấn', sex: SEX_TYPES.MALE, first_name: 'Phạm Anh' }, position: { x: 0, y: 0 } },
  { id: '6C35', data: { label: 'Phượng', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '6C36', data: { label: 'Nhị', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '6C37', data: { label: 'Duy', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '6C38', data: { label: 'Ngọc', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '6C39', data: { label: 'Ngà', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '6C40', data: { label: 'Nguyệt', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '6C41', data: { label: 'Đức', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '6C42', data: { label: 'Thủy', sex: SEX_TYPES.FEMALE }, position: { x: 0, y: 0 } },
  { id: '6C43', data: { label: 'Chung', sex: SEX_TYPES.MALE }, position: { x: 0, y: 0 } },
  { id: '6C44', data: { label: 'Lan', sex: SEX_TYPES.FEMALE, }, position: { x: 0, y: 0 } },
  { id: '6C45', data: { label: 'Hà', sex: SEX_TYPES.FEMALE, }, position: { x: 0, y: 0 } },
  { id: '6C46', data: { label: 'Linh', sex: SEX_TYPES.MALE, }, position: { x: 0, y: 0 } },
  { id: '6C47', data: { label: 'Sơn', sex: SEX_TYPES.MALE, first_name: 'Phạm Đức' }, position: { x: 0, y: 0 } },
  { id: '6C48', data: { label: 'Trinh', sex: SEX_TYPES.FEMALE, first_name: 'Phạm Phương' }, position: { x: 0, y: 0 } },
  { id: '6C49', data: { label: 'Anh', sex: SEX_TYPES.MALE, first_name: 'Phạm Xuân' }, position: { x: 0, y: 0 } },
  { id: '6C50', data: { label: 'Dũng', sex: SEX_TYPES.MALE, first_name: 'Phạm Tiến' }, position: { x: 0, y: 0 } },
  { id: '6C51', data: { label: 'Hiếu', sex: SEX_TYPES.MALE, first_name: 'Phạm Ngọc' }, position: { x: 0, y: 0 } },
  { id: '6C52', data: { label: 'Hân', sex: SEX_TYPES.FEMALE, first_name: 'Phạm Gia' }, position: { x: 0, y: 0 } },
  { id: '6C53', data: { label: 'Tuân', sex: SEX_TYPES.MALE, first_name: 'Phạm'}, position: { x: 0, y: 0 } },
  { id: '6C54', data: { label: 'Kiên', sex: SEX_TYPES.MALE, first_name: 'Phạm' }, position: { x: 0, y: 0 } },

  // end doi 6

  //dai ton
  //trung ton
  //tieu ton
  { id: '7C1', data: { label: 'Nhật', sex: SEX_TYPES.MALE, first_name: "Phạm Minh" }, position: { x: 0, y: 0 } },
  { id: '7C2', data: { label: 'Dương', sex: SEX_TYPES.MALE, first_name: "Phạm Tùng" }, position: { x: 0, y: 0 } },
  { id: '7C3', data: { label: 'Thảo', sex: SEX_TYPES.MALE, first_name: "Phạm Tiến" }, position: { x: 0, y: 0 } },
  { id: '7C4', data: { label: 'Phát', sex: SEX_TYPES.MALE, first_name: "Phạm Quang" }, position: { x: 0, y: 0 } },
  { id: '7C5', data: { label: 'Đức', sex: SEX_TYPES.MALE, first_name: "Phạm Minh" }, position: { x: 0, y: 0 } },
];



const addFamilyName = (data) => {
  data.forEach(item => {
    if (item.data.first_name) {
      item.data.label = `${item.data.first_name}  ${item.data.label}`
    } else {
      if (item.data.sex == SEX_TYPES.MALE) {
        item.data.label = `${FamilyName} Văn ${item.data.label}`
      } else if(item.data.sex == SEX_TYPES.FEMALE) {
        item.data.label = `${FamilyName} Thị ${item.data.label}`
      }
    }
  })
}

const addType = (data) => {
  data.forEach(item => {
    if (!item.type) {
      item.type = 'customNode'
    }
  })
}

addFamilyName(initialNodes)
addType(initialNodes)

let initialEdges: Edge[] = [
  { id: '1', source: 'thuyto', target: '00A' },
  { id: '2', source: 'thuyto', target: '00B' },
  { id: '3', source: 'thuyto', target: '00C' },

  { id: '3', source: '00A', target: '0A' },

  { id: '3', source: '00B', target: '0B1' },
  { id: '3', source: '00B', target: '0B2' },

  { id: '3', source: '00C', target: '0C1' },
  { id: '3', source: '00C', target: '0C2' },

  { id: '5', source: '0A', target: '1A1' },
  { id: '5', source: '0A', target: '1A2' },

  { id: '6', source: '0B1', target: '1B0' },
  { id: '7', source: '0B2', target: '1B1' },
  { id: '8', source: '0B2', target: '1B2' },
  { id: '9', source: '0B2', target: '1B3' },
  { id: '10', source: '0B2', target: '1B4' },

  { id: '11', source: '0C1', target: '1C1' },
  { id: '12', source: '0C2', target: '1C2' },
  { id: '13', source: '0C2', target: '1C3' },

  { id: '14', source: '1A2', target: '2A0' },
   { id: '15', source: '1A2', target: '2A1' },

   { id: '17', source: '1A1', target: '2A2' },
   { id: '18', source: '1A1', target: '2A3' },
   { id: '19', source: '1A1', target: '2A4' },
   { id: '20', source: '1A1', target: '2A5' },

   { id: '21', source: '1B0', target: '2B0' },
   { id: '22', source: '1B1', target: '2B1' },
   { id: '23', source: '1B1', target: '2B2' },
   { id: '24', source: '1B1', target: '2B3' },
  { id: '25', source: '1B3', target: '2B4' },
  { id: '26', source: '1B4', target: '2B5' },
  { id: '27', source: '1B4', target: '2B6' },
  { id: '28', source: '1B4', target: '2B7' },
  { id: '29', source: '1B4', target: '2B8' },
  { id: '30', source: '1B4', target: '2B9' },
  { id: '31', source: '1B4', target: '2B10' },

  { id: '32', source: '1C1', target: '2C1' },
  { id: '33', source: '1C1', target: '2C2' },
  { id: '34', source: '1C2', target: '2C3' },
  { id: '35', source: '1C2', target: '2C4' },
  { id: '36', source: '1C3', target: '2C5' },
  { id: '37', source: '1C3', target: '2C6' },

  
  { id: '40', source: '2A2', target: '3A1' },
  { id: '41', source: '2A2', target: '3A2' },
  { id: '42', source: '2A3', target: '3A3' },
  { id: '43', source: '2A1', target: '3A4' },
  { id: '44', source: '2A1', target: '3A5' },
  { id: '45', source: '2A8', target: '3A6' },
  { id: '46', source: '2A0', target: '3A7' },
  { id: '47', source: '2A0', target: '3A8' },
  { id: '48', source: '2A0', target: '3A9' },
  { id: '49', source: '2A0', target: '3A10' },
  { id: '50', source: '2A0', target: '3A11' },
  { id: '51', source: '2A0', target: '3A12' },


  { id: '52', source: '2B0', target: '3B0' },
  { id: '53', source: '2B4', target: '3B1' },
  { id: '54', source: '2B4', target: '3B2' },
  { id: '55', source: '2B4', target: '3B3' },
  { id: '56', source: '2B5', target: '3B4' },
  { id: '57', source: '2B8', target: '3B5' },
  { id: '58', source: '2B8', target: '3B6' },
  { id: '59', source: '2B8', target: '3B7' },
  { id: '60', source: '2B8', target: '3B8' },
  { id: '61', source: '2B8', target: '3B9' },
  { id: '62', source: '2B8', target: '3B10' },
  { id: '63', source: '2B9', target: '3B11' },
  { id: '64', source: '2B9', target: '3B12' },
  { id: '65', source: '2B9', target: '3B13' },

  { id: '66', source: '2C1', target: '3C1' },
  { id: '67', source: '2C1', target: '3C2' },
  { id: '68', source: '2C1', target: '3C3' },
  { id: '69', source: '2C1', target: '3C4' },
  { id: '70', source: '2C2', target: '3C5' },
  { id: '71', source: '2C2', target: '3C6' },
  { id: '72', source: '2C2', target: '3C7' },
  { id: '73', source: '2C4', target: '3C8' },
  { id: '74', source: '2C6', target: '3C9' },
  { id: '75', source: '2C6', target: '3C10' },
  { id: '76', source: '2C6', target: '3C11' },
  { id: '77', source: '2C6', target: '3C12' },


  { id: '78', source: '3A1', target: '4A1' },
  { id: '79', source: '3A1', target: '4A2' },
  { id: '80', source: '3A1', target: '4A3' },
  { id: '81', source: '3A1', target: '4A4' },
  { id: '82', source: '3A1', target: '4A5' },
  { id: '83', source: '3A1', target: '4A6' },
  { id: '84', source: '3A3', target: '4A7' },
  { id: '85', source: '3A3', target: '4A8' },
  { id: '86', source: '3A3', target: '4A9' },
  { id: '87', source: '3A3', target: '4A10' },
  { id: '88', source: '3A3', target: '4A11' },
  { id: '89', source: '3A3', target: '4A12' },
  { id: '90', source: '3A3', target: '4A13' },

  { id: '3g', source: '3B0', target: '4B01' },
  { id: '3h', source: '3B0', target: '4B02' },
  { id: '3h', source: '3B0', target: '4B03' },
  { id: '3h', source: '3B0', target: '4B04' },
  { id: '3h', source: '3B0', target: '4B05' },
  { id: '3h', source: '3B0', target: '4B06' },
  { id: '3h', source: '3B0', target: '4B07' },

  { id: '3h', source: '3B3', target: '4B1' },
  { id: '3h', source: '3B3', target: '4B2' },
  { id: '3h', source: '3B3', target: '4B3' },
  { id: '3h', source: '3B3', target: '4B4' },
  { id: '3h', source: '3B3', target: '4B5' },

  { id: '3h', source: '3B4', target: '4B6' },
  { id: '3h', source: '3B4', target: '4B7' },
  { id: '3h', source: '3B4', target: '4B8' },
  { id: '3h', source: '3B4', target: '4B9' },
  { id: '3h', source: '3B4', target: '4B10' },
  { id: '3h', source: '3B4', target: '4B11' },
  { id: '3h', source: '3B4', target: '4B12' },
  { id: '3h', source: '3B4', target: '4B13' },
  { id: '3h', source: '3B4', target: '4B14' },

  { id: '3h', source: '3B7', target: '4B15' },
  { id: '3h', source: '3B7', target: '4B16' },
  { id: '3h', source: '3B7', target: '4B17' },
  { id: '3h', source: '3B7', target: '4B18' },

  { id: '3h', source: '3B10', target: '4B19' },
  { id: '3h', source: '3B10', target: '4B20' },

  { id: '3h', source: '3B11', target: '4B21' },
  { id: '3h', source: '3B11', target: '4B22' },

  { id: '3h', source: '3B13', target: '4B23' },
  { id: '3h', source: '3B13', target: '4B24' },
  { id: '3h', source: '3B13', target: '4B25' },
  { id: '3h', source: '3B13', target: '4B26' },
  { id: '3h', source: '3B13', target: '4B27' },
  { id: '3h', source: '3B13', target: '4B28' },

  { id: '3h', source: '3C2', target: '4C1' },
  { id: '3h', source: '3C2', target: '4C2' },
  { id: '3h', source: '3C2', target: '4C3' },
  { id: '3h', source: '3C2', target: '4C4' },
  { id: '3h', source: '3C2', target: '4C5' },
  { id: '3h', source: '3C2', target: '4C6' },
  { id: '3h', source: '3C2', target: '4C7' },

  { id: '3h', source: '3C5', target: '4C8' },
  { id: '3h', source: '3C5', target: '4C9' },
  { id: '3h', source: '3C5', target: '4C10' },
  { id: '3h', source: '3C5', target: '4C11' },

  { id: '3h', source: '3C8', target: '4C12' },
  { id: '3h', source: '3C8', target: '4C13' },
  { id: '3h', source: '3C8', target: '4C14' },

  { id: '3h', source: '3C9', target: '4C15' },
  { id: '3h', source: '3C9', target: '4C16' },
  { id: '3h', source: '3C9', target: '4C17' },
  { id: '3h', source: '3C9', target: '4C18' },

  { id: '3h', source: '3C10', target: '4C19' },
  { id: '3h', source: '3C10', target: '4C20' },
  { id: '3h', source: '3C10', target: '4C21' },
  { id: '3h', source: '3C10', target: '4C22' },
  { id: '3h', source: '3C10', target: '4C23' },
  { id: '3h', source: '3C10', target: '4C24' },
  // trung ton
  { id: '3h', source: '4A1', target: '5A1' },
  { id: '3h', source: '4A1', target: '5A2' },
  { id: '3h', source: '4A1', target: '5A3' },
  { id: '3h', source: '4A1', target: '5A4' },

  { id: '3h', source: '4A4', target: '5A5' },
  { id: '3h', source: '4A4', target: '5A6' },

  { id: '3h', source: '4A6', target: '5A7' },

  { id: '3h', source: '4A7', target: '5A8' },
  { id: '3h', source: '4A7', target: '5A9' },

  { id: '3h', source: '4A10', target: '5A10' },
  { id: '3h', source: '4A10', target: '5A11' },

  { id: '3h', source: '4B03', target: '5B0' },
  { id: '3h', source: '4B03', target: '5B1' },
  { id: '3h', source: '4B03', target: '5B2' },
  { id: '3h', source: '4B03', target: '5B3' },

  { id: '3h', source: '4B04', target: '5B4' },
  { id: '3h', source: '4B04', target: '5B5' },
  { id: '3h', source: '4B04', target: '5B6' },

  { id: '3h', source: '4B06', target: '5B7' },
  { id: '3h', source: '4B06', target: '5B8' },

  { id: '3h', source: '4B1', target: '5B9' },
  { id: '3h', source: '4B1', target: '5B10' },
  { id: '3h', source: '4B2', target: '5B11' },
  { id: '3h', source: '4B2', target: '5B12' },
  { id: '3h', source: '4B8', target: '5B13' },
  { id: '3h', source: '4B8', target: '5B14' },
  { id: '3h', source: '4B8', target: '5B15' },
  { id: '3h', source: '4B9', target: '5B16' },
  { id: '3h', source: '4B9', target: '5B17' },
  { id: '3h', source: '4B9', target: '5B18' },
  { id: '3h', source: '4B12', target: '5B19' },
  { id: '3h', source: '4B12', target: '5B20' },
  { id: '3h', source: '4B12', target: '5B21' },
  { id: '3h', source: '4B13', target: '5B22' },
  { id: '3h', source: '4B13', target: '5B23' },
  { id: '3h', source: '4B13', target: '5B24' },

  { id: '3h', source: '4B15', target: '5B25' },
  { id: '3h', source: '4B15', target: '5B26' },
  { id: '3h', source: '4B15', target: '5B27' },
  { id: '3h', source: '4B17', target: '5B28' },
  { id: '3h', source: '4B17', target: '5B29' },
  { id: '3h', source: '4B20', target: '5B30' },
  { id: '3h', source: '4B20', target: '5B31' },

  { id: '3h', source: '4B22', target: '5B32' },
  { id: '3h', source: '4B22', target: '5B33' },
  { id: '3h', source: '4B22', target: '5B34' },

  { id: '3h', source: '4B23', target: '5B35' },
  { id: '3h', source: '4B23', target: '5B36' },
  { id: '3h', source: '4B23', target: '5B37' },

  { id: '3h', source: '4B27', target: '5B38' },
  { id: '3h', source: '4B27', target: '5B39' },
  { id: '3h', source: '4B27', target: '5B40' },
  { id: '3h', source: '4B27', target: '5B41' },
  
  { id: '3h', source: '4C1', target: '5C1' },
  { id: '3h', source: '4C1', target: '5C2' },
  { id: '3h', source: '4C1', target: '5C3' },
  { id: '3h', source: '4C1', target: '5C4' },

  { id: '3h', source: '4C2', target: '5C5' },
  { id: '3h', source: '4C2', target: '5C6' },
  { id: '3h', source: '4C2', target: '5C7' },
  { id: '3h', source: '4C2', target: '5C8' },
  { id: '3h', source: '4C2', target: '5C9' },


  { id: '3h', source: '4C10', target: '5C11' },
  { id: '3h', source: '4C10', target: '5C12' },
  { id: '3h', source: '4C10', target: '5C13' },
  { id: '3h', source: '4C10', target: '5C14' },
  { id: '3h', source: '4C10', target: '5C15' },
  { id: '3h', source: '4C10', target: '5C16' },

  { id: '3h', source: '4C11', target: '5C17' },
  { id: '3h', source: '4C11', target: '5C18' },
  { id: '3h', source: '4C11', target: '5C19' },
  { id: '3h', source: '4C11', target: '5C20' },

  { id: '3h', source: '4C12', target: '5C21' },
  { id: '3h', source: '4C12', target: '5C22' },
  { id: '3h', source: '4C12', target: '5C23' },
  { id: '3h', source: '4C12', target: '5C24' },

  { id: '3h', source: '4C13', target: '5C25' },
  { id: '3h', source: '4C13', target: '5C26' },
  { id: '3h', source: '4C13', target: '5C27' },
  { id: '3h', source: '4C13', target: '5C28' },

  { id: '3h', source: '4C15', target: '5C29' },
  { id: '3h', source: '4C15', target: '5C30' },
  { id: '3h', source: '4C15', target: '5C31' },
  { id: '3h', source: '4C15', target: '5C32' },
  { id: '3h', source: '4C15', target: '5C33' },
  { id: '3h', source: '4C15', target: '5C34' },
  { id: '3h', source: '4C15', target: '5C35' },
  { id: '3h', source: '4C15', target: '5C36' },

  { id: '3h', source: '4C16', target: '5C37' },
  { id: '3h', source: '4C16', target: '5C38' },
  { id: '3h', source: '4C16', target: '5C39' },

  { id: '3h', source: '4C18', target: '5C40' },
  { id: '3h', source: '4C18', target: '5C41' },

   { id: '3h', source: '5A2', target: '6A1' },
   { id: '3h', source: '5A9', target: '6A2' },

   { id: '3h', source: '5B0', target: '6B1' },

  { id: '3h', source: '5B9', target: '6B2' },
  { id: '3h', source: '5B9', target: '6B3' },
  { id: '3h', source: '5B9', target: '6B4' },
  { id: '3h', source: '5B32', target: '6B5' },
  { id: '3h', source: '5B32', target: '6B6' },
  { id: '3h', source: '5B32', target: '6B7' },
  { id: '3h', source: '5B33', target: '6B8' },
  { id: '3h', source: '5B34', target: '6B9' },

   { id: '3h', source: '5C1', target: '6C1' },
   { id: '3h', source: '5C3', target: '6C2' },
   { id: '3h', source: '5C4', target: '6C3' },

   { id: '3h', source: '5C5', target: '6C4' },
   { id: '3h', source: '5C5', target: '6C5' },
   { id: '3h', source: '5C5', target: '6C6' },
   { id: '3h', source: '5C5', target: '6C7' },

   { id: '3h', source: '5C12', target: '6C8' },
   { id: '3h', source: '5C12', target: '6C9' },
   { id: '3h', source: '5C12', target: '6C10' },

   { id: '3h', source: '5C13', target: '6C11' },
   { id: '3h', source: '5C13', target: '6C12' },

   { id: '3h', source: '5C14', target: '6C13' },
   { id: '3h', source: '5C14', target: '6C14' },

   { id: '3h', source: '5C15', target: '6C15' },
   { id: '3h', source: '5C15', target: '6C16' },

   { id: '3h', source: '5C17', target: '6C17' },
   { id: '3h', source: '5C17', target: '6C18' },

   { id: '3h', source: '5C18', target: '6C19' },
   { id: '3h', source: '5C18', target: '6C20' },

   { id: '3h', source: '5C19', target: '6C21' },
   { id: '3h', source: '5C19', target: '6C22' },

   { id: '3h', source: '5C21', target: '6C23' },
   { id: '3h', source: '5C21', target: '6C24' },

   { id: '3h', source: '5C22', target: '6C25' },
   { id: '3h', source: '5C22', target: '6C26' },

   { id: '3h', source: '5C25', target: '6C27' },
   { id: '3h', source: '5C25', target: '6C28' },
   { id: '3h', source: '5C25', target: '6C29' },

   { id: '3h', source: '5C26', target: '6C30' },
   { id: '3h', source: '5C26', target: '6C31' },

   { id: '3h', source: '5C27', target: '6C32' },
   { id: '3h', source: '5C27', target: '6C33' },

   { id: '3h', source: '5C30', target: '6C34' },
   { id: '3h', source: '5C30', target: '6C35' },
   { id: '3h', source: '5C30', target: '6C36' },
   { id: '3h', source: '5C30', target: '6C37' },

   { id: '3h', source: '5C31', target: '6C38' },
   { id: '3h', source: '5C31', target: '6C39' },
   { id: '3h', source: '5C31', target: '6C40' },
   { id: '3h', source: '5C31', target: '6C41' },

   { id: '3h', source: '5C32', target: '6C42' },
   { id: '3h', source: '5C32', target: '6C43' },
   { id: '3h', source: '5C32', target: '6C44' },

   { id: '3h', source: '5C34', target: '6C45' },
   { id: '3h', source: '5C34', target: '6C46' },

   { id: '3h', source: '5C35', target: '6C47' },
   { id: '3h', source: '5C35', target: '6C48' },

   { id: '3h', source: '5C37', target: '6C49' },
   { id: '3h', source: '5C37', target: '6C50' },

   { id: '3h', source: '5C39', target: '6C51' },
   { id: '3h', source: '5C39', target: '6C52' },

   { id: '3h', source: '5C41', target: '6C53' },
   { id: '3h', source: '5C41', target: '6C54' },

   { id: '3h', source: '6C46', target: '7C1' },
   { id: '3h', source: '6C34', target: '7C2' },
   { id: '3h', source: '6C34', target: '7C3' },
   { id: '3h', source: '6C37', target: '7C4' },
   { id: '3h', source: '6C37', target: '7C5' },
];

initialEdges.forEach((item, index) => item.id = index + '')

export { initialNodes, initialEdges };