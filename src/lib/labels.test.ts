import { describe, expect, it } from 'vitest';
import { callLanguageLabel } from './labels';

describe('callLanguageLabel', () => {
  it('đã phân tích: theo ngôn ngữ đã dùng', () => {
    expect(callLanguageLabel('vi', 'vi')).toBe('Tiếng Việt');
    expect(callLanguageLabel('en', 'en')).toBe('Tiếng Anh');
  });

  it('người dùng chọn tự nhận: ghi rõ là tự nhận', () => {
    expect(callLanguageLabel('auto', 'en')).toBe('Tiếng Anh (tự nhận)');
    expect(callLanguageLabel('auto', null)).toBe('Tự nhận (chưa xác định)');
  });

  it('chưa phân tích: theo ngôn ngữ người dùng chọn', () => {
    expect(callLanguageLabel('en', null)).toBe('Tiếng Anh');
    expect(callLanguageLabel('vi', undefined)).toBe('Tiếng Việt');
  });
});
