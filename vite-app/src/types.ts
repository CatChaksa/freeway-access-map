
export type AccessibilityStatus = 'full' | 'partial' | 'none' | 'unknown';

export interface AccessibilityCriteria {
    id: string;
    title: string;
    value: string;
}

export interface Place {
    id: number;
    name: string;
    address: string;
    accessibility: string;
    accessibilityLabel: string;
    description: string;
    image: string;
    region?: string;
    city?: string;
    website?: string;
    hours?: string;
    hasRamp?: boolean;
    hasElevator?: boolean;
    hasAccessibleToilet?: boolean;
    accessibility_criteria?: AccessibilityCriteria[];
}

export interface AppState {
    places: Place[];
    search: string;
    accessibility: string;
}