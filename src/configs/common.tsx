
// Base interface for common properties
export interface BaseCard {
    type: 'promo' | 'info' | 'feature';
    title: string;
    imageUrl: string;
    timestamp: string;
}

// Interface for Promotional Card
export interface PromoCard extends BaseCard {
    type: 'promo';
    discount: string;
    promoCode: string;
    ctaText: string;
    isPromoted: boolean;
    isViewed: boolean;
}

// Interface for Informational Card
export interface InfoCard extends BaseCard {
    type: 'info';
    description: string;
    tags: string[];
    readTime: string;
    avatar: string;
    interactions: number;
}

// Interface for Feature Card
export interface FeatureCard extends BaseCard {
    type: 'feature';
    description: string;
    techIcon: string;
    tags: string[];
    readTime: string;
    isViewed: boolean;
}

// Union type for all card types
export type CardData = PromoCard | InfoCard | FeatureCard;

// Array type
export type CardDataList = CardData[];

export const cardDataList: CardDataList = [
    // Promotional Card (Build Your Own Tech Course)
    {
        type: "promo" as const,
        title: "Build Your Own Tech Course & Start Earning: 30% off with code '10XR",
        imageUrl: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?&auto=format&fit=crop&w=1200&q=80", // Placeholder image
        discount: "30% OFF",
        promoCode: "10XR",
        ctaText: "Learn More",
        isPromoted: true,
        isViewed: false,
        timestamp: "Jun 06, 2025", // Current date as a placeholder
    },
    // Informational Card (IW Profiler)
    {
        type: "info" as const,
        title: "IW Profiler: Your Digital Detective Platform",
        description: "Uncover Hidden Profiles with Just One Click.",
        imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?&auto=format&fit=crop&w=1200&q=80", // Placeholder image
        tags: ["#security", "#cyber", "#osint"],
        timestamp: "May 28, 2025",
        readTime: "7m read time",
        avatar: "https://media.daily.dev/image/upload/s--6Q2lnUNa--/f_auto/v1715581987/avatars/avatar_gKJMx9kKXdRpYViAnTF4H",
        interactions: 7, // Based on the upvote count in the image
    },
    // Feature Card (Visual Studio Code)
    {
        type: "feature" as const,
        title: "Visual Studio Code now supports Baseline",
        description: "Baseline Support in VS Code",
        imageUrl: "https://images.unsplash.com/photo-1479030160180-b1860951d696?&auto=format&fit=crop&w=1200&q=80", // Placeholder image
        techIcon: "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5", // Placeholder tech icon
        timestamp: "Jun 06, 2025", // Current date as a placeholder
        tags: ["#security", "#cyber", "#osint"],
        readTime: "3m read",
        isViewed: true,
    },
    {
        type: "promo" as const,
        title: "Build Your Own Tech Course & Start Earning: 30% off with code '10XR",
        imageUrl: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?&auto=format&fit=crop&w=1200&q=80", // Placeholder image
        discount: "30% OFF",
        promoCode: "10XR",
        ctaText: "Learn More",
        isPromoted: true,
        isViewed: false,
        timestamp: "Jun 06, 2025", // Current date as a placeholder
    },
    // Informational Card (IW Profiler)
    {
        type: "info" as const,
        title: "IW Profiler: Your Digital Detective Platform",
        description: "Uncover Hidden Profiles with Just One Click.",
        imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?&auto=format&fit=crop&w=1200&q=80", // Placeholder image
        tags: ["#security", "#cyber", "#osint"],
        timestamp: "May 28, 2025",
        readTime: "7m read time",
        avatar: "https://media.daily.dev/image/upload/s--6Q2lnUNa--/f_auto/v1715581987/avatars/avatar_gKJMx9kKXdRpYViAnTF4H",
        interactions: 7, // Based on the upvote count in the image
    },
    // Feature Card (Visual Studio Code)
    {
        type: "feature" as const,
        title: "Visual Studio Code now supports Baseline",
        description: "Baseline Support in VS Code",
        imageUrl: "https://images.unsplash.com/photo-1479030160180-b1860951d696?&auto=format&fit=crop&w=1200&q=80", // Placeholder image
        techIcon: "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5", // Placeholder tech icon
        timestamp: "Jun 06, 2025", // Current date as a placeholder
        tags: ["#security", "#cyber", "#osint"],
        readTime: "3m read",
        isViewed: true,
    },
];