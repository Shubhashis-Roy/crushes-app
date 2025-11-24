import BasicInfoStep from "./BasicInfo";
import CareerEducationStep from "./CareerEducationStep";
import ProfileSetupStep from "./ProfileSetupStep";
import PreferencesStep from "./PreferencesStep";
import PermissionsStep from "./PermissionsStep";
import PreviewStep from "./PreviewStep"; 

export interface StepItem {
  component: React.ComponentType<any>;
  title: string;
}

export const steps = [
  { component: BasicInfoStep, title: "Basic", icon: "person-outline" },
  { component: CareerEducationStep, title: "Career", icon: "briefcase-outline" },
  { component: ProfileSetupStep, title: "Profile", icon: "image-outline" },
  { component: PreferencesStep, title: "Prefs", icon: "options-outline" },
  { component: PermissionsStep, title: "Perms", icon: "lock-closed-outline" },
  { component: PreviewStep, title: "Preview", icon: "eye-outline" },
];
