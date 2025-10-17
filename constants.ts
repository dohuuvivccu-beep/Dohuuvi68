import type { StyleOption } from './types';

const PROMPT_SUFFIX = "The subject is a successful Vietnamese entrepreneur from the Đỗ (Đậu) family clan. The final image should be photorealistic, high-resolution, and professional. Critically important: the person's face from the original photo must be preserved with 100% accuracy. Do not change their facial features.";

export const STYLE_OPTIONS: StyleOption[] = [
  {
    id: 'chairman_office',
    label: 'Phòng chủ tịch',
    prompt: `Edit this image. Place the person in a luxurious, modern chairman's office with a large window showing a bustling city skyline like Ho Chi Minh City or Hanoi. ${PROMPT_SUFFIX}`,
    imageUrl: 'https://images.pexels.com/photos/853168/pexels-photo-853168.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    id: 'event',
    label: 'Sự kiện',
    prompt: `Edit this image. Place the person speaking confidently at a podium during a major business conference or gala event. The background should be slightly blurred with event branding. ${PROMPT_SUFFIX}`,
    imageUrl: 'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    id: 'stage',
    label: 'Trên sân khấu',
    prompt: `Edit this image. Place the person on a grand stage, receiving a prestigious business award. There are bright spotlights and a large audience is visible but out of focus. ${PROMPT_SUFFIX}`,
    imageUrl: 'https://images.pexels.com/photos/1709003/pexels-photo-1709003.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    id: 'supercar',
    label: 'Với siêu xe',
    prompt: `Edit this image. Place the person standing proudly next to a sleek, modern luxury supercar (e.g., Rolls-Royce, Maybach, Bentley) in front of an upscale building. ${PROMPT_SUFFIX}`,
    imageUrl: 'https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    id: 'vip_jet',
    label: 'Khoang VIP máy bay',
    prompt: `Edit this image. Place the person sitting comfortably and looking out the window in a private, luxurious VIP airplane cabin with plush leather seats and wood trim. ${PROMPT_SUFFIX}`,
    imageUrl: 'https://images.pexels.com/photos/4624441/pexels-photo-4624441.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    id: 'ancestral_tomb',
    label: 'Bên mộ tổ',
    prompt: `Edit this image. Place the person standing respectfully and with reverence beside the beautifully maintained ancestral tomb area of the Đỗ (Đậu) clan of Vietnam. The setting is serene and dignified. ${PROMPT_SUFFIX}`,
    imageUrl: 'https://images.pexels.com/photos/1680140/pexels-photo-1680140.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    id: 'ancestor_worship',
    label: 'Lễ tổ tiên',
    prompt: `Edit this image. Place the person standing beside a magnificent and neat (khang trang), traditional Vietnamese ancestral altar. The altar must be dignified, must not have any photographs on it, and must prominently feature the words 'TỔ TIÊN HỌ ĐỖ (ĐẬU) VIỆT NAM' carved or written on it. The person's hands are clasped in a gesture of respect as they pay homage. Their body is oriented towards the altar, but their face should be turned slightly towards the camera in a 3/4 view so their facial features are clearly visible. ${PROMPT_SUFFIX}`,
    imageUrl: 'https://i.ibb.co/5Wg1N7L/images.jpg',
  },
  {
    id: 'with_chairman',
    label: 'Với chủ tịch HĐ',
    prompt: `Edit this image. Place the person in a formal photograph, shaking hands with the esteemed Chairman of the Đỗ (Đậu) Clan Council of Vietnam. Both are dressed in professional attire. ${PROMPT_SUFFIX}`,
    imageUrl: 'https://images.pexels.com/photos/7648749/pexels-photo-7648749.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    id: 'with_council',
    label: 'Với Hội đồng',
    prompt: `Edit this image. Place the person in a group photograph with the respected members of the Đỗ (Đậu) Clan Council of Vietnam. The setting is a formal meeting room or event hall. ${PROMPT_SUFFIX}`,
    imageUrl: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
];