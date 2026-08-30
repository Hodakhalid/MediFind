import { useContext } from "react";
import { PharmacyContext } from "./PharmacyContext";

export function usePharmacy() {
  return useContext(PharmacyContext);
}