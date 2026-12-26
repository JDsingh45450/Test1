import { AVATAR_PRESETS, AvatarPresetId, AvatarType } from '../../types/platform';

interface AnimalAvatarProps {
  presetId: AvatarPresetId;
  avatarType?: AvatarType;
  avatarData?: string;
  photoUrl?: string;
  displayName?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

export function PresetAnimalSvg({ presetId }: { presetId: AvatarPresetId }) {
  switch (presetId) {
    case 'panda':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <circle cx="26" cy="26" r="14" fill="#161616" />
          <circle cx="26" cy="26" r="5" fill="#DE8B7A" />
          <circle cx="74" cy="26" r="14" fill="#161616" />
          <circle cx="74" cy="26" r="5" fill="#DE8B7A" />
          <ellipse cx="50" cy="56" rx="34" ry="30" fill="#FFFFFF" stroke="#161616" strokeWidth="5" />
          <ellipse cx="36" cy="53" rx="10" ry="8" transform="rotate(-14 36 53)" fill="#161616" />
          <ellipse cx="64" cy="53" rx="10" ry="8" transform="rotate(14 64 53)" fill="#161616" />
          <circle cx="37" cy="52" r="4" fill="#FFFFFF" />
          <circle cx="38" cy="52" r="2" fill="#161616" />
          <circle cx="63" cy="52" r="4" fill="#FFFFFF" />
          <circle cx="62" cy="52" r="2" fill="#161616" />
          <ellipse cx="50" cy="62" rx="5" ry="3.5" fill="#161616" />
          <path d="M42 69 Q50 76 58 69" fill="none" stroke="#161616" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="25" cy="64" r="5" fill="#DE8B7A" />
          <circle cx="75" cy="64" r="5" fill="#DE8B7A" />
        </svg>
      );
    case 'fox':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <polygon points="18,48 26,12 48,32" fill="#FF8A3D" stroke="#161616" strokeWidth="5" strokeLinejoin="round" />
          <polygon points="82,48 74,12 52,32" fill="#FF8A3D" stroke="#161616" strokeWidth="5" strokeLinejoin="round" />
          <ellipse cx="50" cy="58" rx="34" ry="27" fill="#FF8A3D" stroke="#161616" strokeWidth="5" />
          <path d="M22 58 Q50 92 78 58 Q64 72 50 56 Q36 72 22 58 Z" fill="#FFFFFF" />
          <circle cx="37" cy="51" r="4.5" fill="#161616" />
          <circle cx="63" cy="51" r="4.5" fill="#161616" />
          <circle cx="38.5" cy="49.5" r="1.5" fill="#FFFFFF" />
          <circle cx="64.5" cy="49.5" r="1.5" fill="#FFFFFF" />
          <polygon points="44,64 56,64 50,71" fill="#161616" />
          <circle cx="26" cy="61" r="4.5" fill="#DE8B7A" />
          <circle cx="74" cy="61" r="4.5" fill="#DE8B7A" />
        </svg>
      );
    case 'cat':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <polygon points="18,50 24,14 48,34" fill="#FFFFFF" stroke="#161616" strokeWidth="5" strokeLinejoin="round" />
          <polygon points="27,38 28,22 40,34" fill="#DE8B7A" />
          <polygon points="82,50 76,14 52,34" fill="#FFFFFF" stroke="#161616" strokeWidth="5" strokeLinejoin="round" />
          <polygon points="73,38 72,22 60,34" fill="#DE8B7A" />
          <ellipse cx="50" cy="57" rx="34" ry="28" fill="#FFFFFF" stroke="#161616" strokeWidth="5" />
          <circle cx="36" cy="53" r="4.5" fill="#161616" />
          <circle cx="64" cy="53" r="4.5" fill="#161616" />
          <circle cx="37.5" cy="51.5" r="1.5" fill="#FFFFFF" />
          <circle cx="65.5" cy="51.5" r="1.5" fill="#FFFFFF" />
          <polygon points="45,62 55,62 50,67" fill="#DE8B7A" stroke="#161616" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M40 70 Q45 75 50 69 Q55 75 60 70" fill="none" stroke="#161616" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="12" y1="57" x2="26" y2="59" stroke="#161616" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="12" y1="65" x2="26" y2="64" stroke="#161616" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="88" y1="57" x2="74" y2="59" stroke="#161616" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="88" y1="65" x2="74" y2="64" stroke="#161616" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'frog':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <circle cx="32" cy="34" r="15" fill="#59D98E" stroke="#161616" strokeWidth="5" />
          <circle cx="68" cy="34" r="15" fill="#59D98E" stroke="#161616" strokeWidth="5" />
          <ellipse cx="50" cy="61" rx="37" ry="25" fill="#59D98E" stroke="#161616" strokeWidth="5" />
          <circle cx="32" cy="34" r="7" fill="#FFFFFF" stroke="#161616" strokeWidth="3" />
          <circle cx="33" cy="34" r="3.5" fill="#161616" />
          <circle cx="68" cy="34" r="7" fill="#FFFFFF" stroke="#161616" strokeWidth="3" />
          <circle cx="67" cy="34" r="3.5" fill="#161616" />
          <ellipse cx="26" cy="62" rx="7" ry="4.5" fill="#DE8B7A" />
          <ellipse cx="74" cy="62" rx="7" ry="4.5" fill="#DE8B7A" />
          <path d="M35 66 Q50 79 65 66" fill="none" stroke="#161616" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'shiba':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <polygon points="18,48 22,16 44,34" fill="#F4B266" stroke="#161616" strokeWidth="5" strokeLinejoin="round" />
          <polygon points="82,48 78,16 56,34" fill="#F4B266" stroke="#161616" strokeWidth="5" strokeLinejoin="round" />
          <ellipse cx="50" cy="57" rx="35" ry="28" fill="#F4B266" stroke="#161616" strokeWidth="5" />
          <ellipse cx="50" cy="67" rx="22" ry="15" fill="#FFF8E8" />
          <circle cx="36" cy="42" r="4" fill="#FFF8E8" />
          <circle cx="64" cy="42" r="4" fill="#FFF8E8" />
          <circle cx="36" cy="53" r="4.5" fill="#161616" />
          <circle cx="64" cy="53" r="4.5" fill="#161616" />
          <ellipse cx="50" cy="62" rx="5.5" ry="4" fill="#161616" />
          <path d="M41 70 Q50 76 59 70" fill="none" stroke="#161616" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="25" cy="63" r="5" fill="#DE8B7A" />
          <circle cx="75" cy="63" r="5" fill="#DE8B7A" />
        </svg>
      );
  }
}

export function AnimalAvatar({
  presetId,
  avatarType = 'preset',
  avatarData,
  photoUrl,
  displayName = 'Student',
  size = 'md',
}: AnimalAvatarProps) {
  const sizeClass =
    size === 'xs'
      ? 'w-9 h-9 border-[3px] rounded-[10px]'
      : size === 'sm'
        ? 'w-11 h-11 border-[3px] rounded-[12px]'
        : size === 'lg'
          ? 'w-20 h-20 border-[4px] rounded-[16px]'
          : 'w-14 h-14 border-[3px] rounded-[14px]';

  const bg = AVATAR_PRESETS.find((p) => p.id === presetId)?.bg ?? '#62B89A';

  if (avatarType === 'custom' && avatarData) {
    return (
      <div
        className={`${sizeClass} border-[#161616] shadow-[3px_3px_0_0_#161616] overflow-hidden bg-white shrink-0`}
      >
        <img src={avatarData} alt={displayName} className="w-full h-full object-cover block" />
      </div>
    );
  }

  if (avatarType === 'google' && photoUrl) {
    return (
      <div
        className={`${sizeClass} border-[#161616] shadow-[3px_3px_0_0_#161616] overflow-hidden bg-white shrink-0`}
      >
        <img
          src={photoUrl}
          alt={displayName}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover block"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} border-[#161616] shadow-[3px_3px_0_0_#161616] overflow-hidden p-0.5 shrink-0`}
      style={{ backgroundColor: bg }}
      aria-label={`${displayName} avatar`}
    >
      <PresetAnimalSvg presetId={presetId} />
    </div>
  );
}
