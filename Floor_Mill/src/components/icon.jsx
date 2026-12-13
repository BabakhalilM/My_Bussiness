// src/utils/iconMap.js
import {
  FaLeaf, FaFire, FaHeartbeat, FaUtensils, FaSeedling, FaIndustry,
} from "react-icons/fa";

export const iconMap = {
  leaf: FaLeaf,
  fire: FaFire,
  heartbeat: FaHeartbeat,
  utensils: FaUtensils,
  seedling: FaSeedling,
  industry: FaIndustry,
};

export const getIcon = (name) => iconMap[name] || FaLeaf;