import rawNations from '@/data/joshuaNations.json';
import { JoshuaNation } from "@/types/prayerGate";

export const JOSHUA_NATIONS: JoshuaNation[] = rawNations as JoshuaNation[];

export function getNationById(id: string): JoshuaNation{
    return (
        JOSHUA_NATIONS.find((nation) => nation.id ===id) ?? JOSHUA_NATIONS[0] 
    );
}