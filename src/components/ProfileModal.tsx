import { ChangeEvent, FormEvent, useRef, useState } from 'react';
import { LogOut, Upload, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  AVATAR_PRESETS,
  AvatarPresetId,
  AvatarType,
  BLUEPRINT_LIMITS,
} from '../types/platform';
import { AnimalAvatar, PresetAnimalSvg } from './mascots/AnimalAvatar';

interface ProfileModalProps {
  onClose: () => void;
}

async function compressImageToDataUrl(file: File): Promise<string> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not read that image file.'));
      el.src = objectUrl;
    });

    const size = 96;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Image processing is unavailable in this browser.');

    const minSide = Math.min(img.naturalWidth, img.naturalHeight);
    const sx = (img.naturalWidth - minSide) / 2;
    const sy = (img.naturalHeight - minSide) / 2;
    ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

    let dataUrl = canvas.toDataURL('image/jpeg', 0.72);
    if (dataUrl.length > BLUEPRINT_LIMITS.AVATAR_DATA_MAX) {
      dataUrl = canvas.toDataURL('image/jpeg', 0.5);
    }
    if (dataUrl.length > BLUEPRINT_LIMITS.AVATAR_DATA_MAX) {
      throw new Error('Please choose a simpler or smaller photo.');
    }
    return dataUrl;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function ProfileModal({ onClose }: ProfileModalProps) {
  const { user, profile, isAdmin, saveProfile, signOut } = useAuth();
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [displayName, setDisplayName] = useState(profile?.displayName ?? 'Student');
  const [avatarType, setAvatarType] = useState<AvatarType>(profile?.avatarType ?? 'preset');
  const [presetId, setPresetId] = useState<AvatarPresetId>(profile?.presetId ?? 'panda');
  const [avatarData, setAvatarData] = useState<string | undefined>(profile?.avatarData);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    if (!file.type.startsWith('image/')) {
      setError('Please pick an image file (JPG, PNG, or WebP).');
      return;
    }
    try {
      const compressed = await compressImageToDataUrl(file);
      setAvatarData(compressed);
      setAvatarType('custom');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not process image.');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await saveProfile({ displayName, avatarType, presetId, avatarData });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#161616]/65 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-settings-title"
    >
      <div className="brutal-card bg-white w-full max-w-[460px] overflow-hidden my-auto">
        <div className="bg-[#164452] border-b-[3.5px] border-[#181615] px-5 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h2
              id="profile-settings-title"
              className="font-display font-extrabold text-[22px] text-[#FFFCF7] m-0"
            >
              Profile & Avatar
            </h2>
            {isAdmin && (
              <span className="bg-[#DFA026] text-[#181615] px-2 py-0.5 rounded-[6px] font-display font-extrabold text-[11px]">
                ADMIN
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile settings"
            className="brutal-btn brutal-focus w-10 h-10 bg-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[3] text-[#161616]" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-5 text-left">
          {/* Live preview */}
          <div className="flex items-center gap-4 bg-[#FFF8E8] border-[3px] border-[#161616] rounded-[12px] p-3.5">
            <AnimalAvatar
              presetId={presetId}
              avatarType={avatarType}
              avatarData={avatarData}
              photoUrl={user?.photoURL ?? profile?.photoUrl}
              displayName={displayName}
              size="lg"
            />
            <div className="min-w-0 flex flex-col gap-1">
              <span className="font-display font-extrabold text-[20px] text-[#161616] truncate">
                {displayName.trim() || 'Your Name'}
              </span>
              <span className="font-sans text-[13px] font-bold text-[#161616]/75 truncate">
                {user?.email}
              </span>
            </div>
          </div>

          {/* Display name */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="profile-display-name"
              className="font-display font-extrabold text-[15px] text-[#161616]"
            >
              Display Name
            </label>
            <input
              id="profile-display-name"
              type="text"
              value={displayName}
              maxLength={BLUEPRINT_LIMITS.DISPLAY_NAME_MAX}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Enter display name"
              className="brutal-input w-full h-[52px] px-4 font-display font-bold text-[17px]"
            />
          </div>

          {/* 5 Cute Animal Character Options */}
          <div className="flex flex-col gap-2">
            <span className="font-display font-extrabold text-[15px] text-[#161616]">
              Pick a cute character
            </span>
            <div className="grid grid-cols-5 gap-2">
              {AVATAR_PRESETS.map((preset) => {
                const selected = avatarType === 'preset' && presetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setPresetId(preset.id);
                      setAvatarType('preset');
                    }}
                    className={`brutal-focus flex flex-col items-center gap-1 p-1.5 rounded-[12px] border-[3px] border-[#111111] cursor-pointer transition-transform ${
                      selected
                        ? 'bg-[#99C4D2] shadow-[4px_4px_0_0_#181615] -translate-y-0.5'
                        : 'bg-[#FFFCF7] shadow-[2px_2px_0_0_#181615]'
                    }`}
                  >
                    <div
                      className="w-11 h-11 rounded-[8px] border-[2px] border-[#161616] overflow-hidden p-0.5"
                      style={{ backgroundColor: preset.bg }}
                    >
                      <PresetAnimalSvg presetId={preset.id} />
                    </div>
                    <span className="font-display font-bold text-[11px] text-[#161616]">
                      {preset.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom upload or Google Photo */}
          <div className="flex flex-wrap gap-2.5">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="brutal-btn brutal-focus flex-1 min-w-[140px] min-h-[48px] px-4 bg-[#62B89A] font-display font-extrabold text-[15px] text-[#181615] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Upload className="w-4 h-4 stroke-[3]" />
              <span>Upload DP</span>
            </button>
            {user?.photoURL && (
              <button
                type="button"
                onClick={() => setAvatarType('google')}
                className={`brutal-btn brutal-focus min-h-[48px] px-4 font-display font-extrabold text-[15px] text-[#181615] cursor-pointer ${
                  avatarType === 'google' ? 'bg-[#99C4D2]' : 'bg-[#FFFCF7]'
                }`}
              >
                Use Google Photo
              </button>
            )}
          </div>

          {error && (
            <p
              role="alert"
              className="brutal-card-sm bg-[#B83227] px-4 py-2.5 text-[14px] font-extrabold text-[#FFFCF7] m-0"
            >
              {error}
            </p>
          )}

          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                void signOut();
                onClose();
              }}
              className="brutal-btn brutal-focus min-h-[50px] px-4 bg-white font-display font-extrabold text-[15px] text-[#161616] flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4 stroke-[3]" />
              <span>Sign out</span>
            </button>
            <button
              type="submit"
              disabled={saving}
              className="brutal-btn brutal-focus min-h-[50px] px-7 bg-[#C85A32] font-display font-extrabold text-[17px] text-[#FFFCF7] cursor-pointer"
            >
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
