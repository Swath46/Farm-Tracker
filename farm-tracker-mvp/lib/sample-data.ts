import { FieldBoundary, ScheduleItem } from "@/types";

export const sampleFields: FieldBoundary[] = [
  {
    id: "f1",
    name: "North Pivot 40",
    workspace: "farmer",
    cropOrTrial: "Corn",
    vertices: [
      { lat: 30.303, lng: -82.983 },
      { lat: 30.305, lng: -82.978 },
      { lat: 30.301, lng: -82.973 },
      { lat: 30.299, lng: -82.979 }
    ],
    notes: "Production field"
  },
  {
    id: "f2",
    name: "Nitrogen Trial 2026",
    workspace: "research",
    cropOrTrial: "N Response Study",
    vertices: [
      { lat: 30.296, lng: -82.99 },
      { lat: 30.2975, lng: -82.986 },
      { lat: 30.2935, lng: -82.9845 },
      { lat: 30.2925, lng: -82.9885 }
    ],
    notes: "24 plots, 4 reps"
  }
];

export const sampleSchedule: ScheduleItem[] = [
  {
    id: "s1",
    workspace: "farmer",
    roleScope: "admin",
    farmName: "Jones Farms",
    fieldName: "North Pivot 40",
    title: "0.75 inch irrigation set",
    operationType: "irrigation",
    date: "2026-03-15",
    status: "planned",
    notes: "Target overnight run"
  },
  {
    id: "s2",
    workspace: "farmer",
    roleScope: "agent",
    farmName: "Jones Farms",
    fieldName: "North Pivot 40",
    title: "Recommend sidedress review",
    operationType: "fertilizer",
    date: "2026-03-17",
    status: "proposed",
    notes: "Review rainfall totals first"
  },
  {
    id: "s3",
    workspace: "research",
    roleScope: "admin",
    farmName: "UF Trial Block",
    fieldName: "Nitrogen Trial 2026",
    title: "Collect V6 stand counts",
    operationType: "sampling",
    date: "2026-03-16",
    status: "planned",
    notes: "Record by plot"
  }
];
