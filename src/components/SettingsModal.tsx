import React, { useEffect, useState } from 'react';
import { Check, Shield, X } from 'lucide-react';
import { TeacherSettings } from '../types/portal';

interface SettingsModalProps {
  open: boolean;
  settings: TeacherSettings;
  onClose: () => void;
  onSaveSettings: (updated: TeacherSettings) => void;
}

export function SettingsModal({
  open,
  settings,
  onClose,
  onSaveSettings,
}: SettingsModalProps) {
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [rememberSession, setRememberSession] = useState(settings.rememberSession);
  const [lockDownloads, setLockDownloads] = useState(settings.lockDownloads);
  const [defaultExportBaseUrl, setDefaultExportBaseUrl] = useState(
    settings.defaultExportBaseUrl,
  );
  const [error, setError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!open) return;
    setCurrentPin('');
    setNewPin('');
    setConfirmPin('');
    setRememberSession(settings.rememberSession);
    setLockDownloads(settings.lockDownloads);
    setDefaultExportBaseUrl(settings.defaultExportBaseUrl);
    setError('');
    setSavedNotice(false);
  }, [open, settings]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    let nextPin = settings.pin;
    const wantsPinChange = currentPin.trim() || newPin.trim() || confirmPin.trim();
    if (wantsPinChange) {
      if (currentPin.trim() !== settings.pin) {
        setError('Mã PIN hiện tại chưa chính xác.');
        return;
      }
      if (newPin.trim().length < 4) {
        setError('Mã PIN / mật khẩu mới cần có ít nhất 4 ký tự.');
        return;
      }
      if (newPin.trim() !== confirmPin.trim()) {
        setError('Xác nhận mã PIN mới không khớp.');
        return;
      }
      nextPin = newPin.trim();
    }

    onSaveSettings({
      pin: nextPin,
      rememberSession,
      defaultExportBaseUrl:
        defaultExportBaseUrl.trim() || 'https://toeic1012.github.io/materials',
      lockDownloads,
    });
    setCurrentPin('');
    setNewPin('');
    setConfirmPin('');
    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 900);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/45 backdrop-blur-[2px]"
    >
      <div className="w-full max-w-md bg-white rounded-[20px] border border-[#F2C6C6] shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-[#FCE4E4] border-b-[3px] border-[#6B1D26] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-[#C93B4B]" aria-hidden="true" />
            <h2 id="settings-modal-title" className="font-display text-base font-bold text-[#1A1A1A]">
              Cài đặt bảo mật & Đồng bộ
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cài đặt"
            className="p-1.5 rounded-full text-[#6B1D26] hover:bg-white/70 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4" noValidate>
          <div className="p-4 rounded-[16px] bg-[#FFF7F7] border border-[#F2D2D2] space-y-3">
            <p className="text-xs font-bold text-[#6B1D26]">Đổi Mã PIN / Mật khẩu Giáo viên</p>
            <div>
              <label htmlFor="pin-current" className="block text-xs font-medium text-[#6E3B41] mb-1">
                Mã PIN hiện tại
              </label>
              <input
                id="pin-current"
                type="password"
                value={currentPin}
                onChange={(e) => setCurrentPin(e.target.value)}
                placeholder="Bỏ trống nếu không đổi PIN"
                className="w-full rounded-xl border border-[#F2C6C6] bg-white px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#C93B4B]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="pin-new" className="block text-xs font-medium text-[#6E3B41] mb-1">
                  Mã PIN mới
                </label>
                <input
                  id="pin-new"
                  type="password"
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                  placeholder="Tối thiểu 4 ký tự"
                  className="w-full rounded-xl border border-[#F2C6C6] bg-white px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#C93B4B]"
                />
              </div>
              <div>
                <label htmlFor="pin-confirm" className="block text-xs font-medium text-[#6E3B41] mb-1">
                  Xác nhận PIN mới
                </label>
                <input
                  id="pin-confirm"
                  type="password"
                  value={confirmPin}
                  onChange={(e) => setConfirmPin(e.target.value)}
                  placeholder="Nhập lại PIN"
                  className="w-full rounded-xl border border-[#F2C6C6] bg-white px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#C93B4B]"
                />
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="settings-base-url"
              className="block text-xs font-semibold text-[#1A1A1A] mb-1.5"
            >
              URL gốc mặc định khi xuất MATERIALS_DATA
            </label>
            <input
              id="settings-base-url"
              type="text"
              value={defaultExportBaseUrl}
              onChange={(e) => setDefaultExportBaseUrl(e.target.value)}
              className="w-full rounded-[14px] border border-[#F2C6C6] px-3.5 py-2 text-xs font-mono text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#C93B4B]"
            />
          </div>

          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={lockDownloads}
              onChange={(e) => setLockDownloads(e.target.checked)}
              className="w-4 h-4 accent-[#C93B4B] cursor-pointer"
            />
            <span className="text-xs font-medium text-[#1A1A1A]">
              Khóa chức năng tải tài liệu xuống (Chỉ cho phép xem trực tiếp)
            </span>
          </label>

          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberSession}
              onChange={(e) => setRememberSession(e.target.checked)}
              className="w-4 h-4 accent-[#C93B4B] cursor-pointer"
            />
            <span className="text-xs text-[#6E3B41]">
              Mặc định ghi nhớ trạng thái mở khóa trên trình duyệt này
            </span>
          </label>

          {error && (
            <p role="alert" className="text-xs font-semibold text-[#B81D24]">
              {error}
            </p>
          )}

          {savedNotice && (
            <p
              role="status"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166534]"
            >
              <Check className="w-4 h-4" />
              Đã lưu cài đặt thành công!
            </p>
          )}

          <div className="pt-3 border-t border-[#FCE4E4] flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-full bg-[#FFF7F7] border border-[#F2C6C6] text-[#6E3B41] font-semibold text-xs cursor-pointer"
            >
              Đóng
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-full bg-[#C93B4B] hover:bg-[#B32E3D] text-white font-display font-semibold text-xs cursor-pointer"
            >
              Lưu cài đặt
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
