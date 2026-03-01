import NorrisBanner from "/norris_banner.webp?url";
import DaantjeBanner from "/daantje_banner.webp?url";
import MoosBanner from "/moos_banner.webp?url";
import FlynnBanner from "/flynn_banner.webp?url";
import { type Cat } from "@/types/types";

const banners = {
  daantje: DaantjeBanner,
  flynn: FlynnBanner,
  moos: MoosBanner,
  norris: NorrisBanner,
};

export const getBanner = (cat?: Cat) => {
  return cat ? banners[cat.name as keyof typeof banners] : null;
};
