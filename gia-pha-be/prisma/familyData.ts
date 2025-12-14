// Family tree data extracted from initData
export const SEX_TYPES = {
  MALE: 1,
  FEMALE: 0,
};

export const familyData = [
  // Đời 0
  { id: '0A', firstName: '?', sex: SEX_TYPES.MALE },
  { id: '0B1', firstName: '?', sex: SEX_TYPES.MALE },
  { id: '0B2', firstName: 'Hiệng', sex: SEX_TYPES.MALE },
  { id: '0C1', firstName: '?', sex: SEX_TYPES.MALE },
  { id: '0C2', firstName: 'Tố', sex: SEX_TYPES.MALE },

  // Đời 1
  { id: '1A1', firstName: 'Phơng', sex: SEX_TYPES.MALE },
  { id: '1A2', firstName: 'Tráng', sex: SEX_TYPES.MALE },
  { id: '1B0', firstName: 'Viên', sex: SEX_TYPES.MALE },
  { id: '1B1', firstName: 'Hiệng', sex: SEX_TYPES.FEMALE },
  { id: '1B2', firstName: 'Mỹ', sex: SEX_TYPES.MALE },
  { id: '1B3', firstName: 'Liên', sex: SEX_TYPES.MALE },
  { id: '1B4', firstName: 'Bường', sex: SEX_TYPES.MALE },
  { id: '1C1', firstName: 'Lẫy', sex: SEX_TYPES.MALE },
  { id: '1C2', firstName: 'Hia', sex: SEX_TYPES.MALE },
  { id: '1C3', firstName: 'Dơn', sex: SEX_TYPES.MALE },

  // Đời 2
  { id: '2A0', firstName: 'Tam', sex: SEX_TYPES.MALE },
  { id: '2A1', firstName: 'Tính', sex: SEX_TYPES.MALE },
  { id: '2A2', firstName: 'Khương', sex: SEX_TYPES.MALE },
  { id: '2A3', firstName: 'Yêm', sex: SEX_TYPES.MALE },
  { id: '2A4', firstName: '?', sex: SEX_TYPES.MALE },
  { id: '2A5', firstName: 'Phác', sex: SEX_TYPES.MALE },
  { id: '2B0', firstName: 'Long', sex: SEX_TYPES.MALE },
  { id: '2B1', firstName: 'Công', sex: SEX_TYPES.FEMALE },
  { id: '2B2', firstName: 'Chế', sex: SEX_TYPES.FEMALE },
  { id: '2B3', firstName: 'Tính', sex: SEX_TYPES.FEMALE },
  { id: '2B4', firstName: 'Tơn', sex: SEX_TYPES.MALE },
  { id: '2B5', firstName: 'Tùng', sex: SEX_TYPES.MALE },
  { id: '2B6', firstName: 'Mựu', sex: SEX_TYPES.FEMALE },
  { id: '2B7', firstName: 'Thước', sex: SEX_TYPES.FEMALE },
  { id: '2B8', firstName: 'Đài', sex: SEX_TYPES.MALE },
  { id: '2B9', firstName: 'Điều', sex: SEX_TYPES.MALE },
  { id: '2B10', firstName: 'Tính', sex: SEX_TYPES.MALE },
  { id: '2C1', firstName: 'Tùy', sex: SEX_TYPES.MALE },
  { id: '2C2', firstName: 'Lữ', sex: SEX_TYPES.MALE },
  { id: '2C3', firstName: 'Phưng', sex: SEX_TYPES.MALE },
  { id: '2C4', firstName: 'Niêm', sex: SEX_TYPES.MALE },
  { id: '2C5', firstName: 'Tố', sex: SEX_TYPES.MALE },
  { id: '2C6', firstName: 'Vy', sex: SEX_TYPES.MALE },
];

export const familyRelations = [
  // Đời 0 to Đời 1
  { source: '0A', target: '1A1' },
  { source: '0A', target: '1A2' },
  { source: '0B1', target: '1B0' },
  { source: '0B2', target: '1B1' },
  { source: '0B2', target: '1B2' },
  { source: '0B2', target: '1B3' },
  { source: '0B2', target: '1B4' },
  { source: '0C1', target: '1C1' },
  { source: '0C2', target: '1C2' },
  { source: '0C2', target: '1C3' },
];
