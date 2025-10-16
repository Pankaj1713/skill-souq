export interface Course {
    _id: string;
    title: string;
}

export interface Reward {
    _id: string;
    type: 'course_complete' | 'referral' | 'achievement' | 'other';
    claimed: boolean;
    coins: number;
    course?: Course;
    title?: string;
    message: string;
    createdAt: string;
    updatedAt: string;
    expiresAt?: string;
}

export interface RewardsResponse {
    rewards: Reward[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
}

export interface ClaimRewardResponse {
    success: boolean;
    message: string;
    reward?: Reward;
}

export interface Transaction {
    _id: string;
    coins: number;
    courses: string[];
    createdAt: string;
    currency: string;
    transactionId: string;
    transactionType: 'credit' | 'debit';
    type: 'coins' | 'course' | 'other';
    updatedAt: string;
    userId: {
        _id: string;
        name: string;
        bio?: string;
        image?: string;
    };
}

export interface TransactionsResponse {
    data: Transaction[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
}

export interface UserProfile {
    _id: string;
    name: string;
    image: string;
    bio: string;
    countryCode: string;
    number: string;
    email: string;
    role: string;
    industry: string;
    experience: string;
    skills: string[];
    goal: string;
    wallet: number;
    referralCode: string;
    referredBy: string | null;
    invitedUsers: any[];
    avgRating: number;
    balance: number;
    earnedCoins: number;
    inviteLink: string;
    lastSeen: string | null;
    isOnline: boolean;
}

export interface ProfileResponse {
    message: string;
    data: UserProfile;
}

export interface FAQ {
    _id: string;
    category: string;
    ques: string;
    ans: string;
    isDeleted: boolean;
    createdAt: string;
    updatedAt: string;
    __v: number;
}

export interface FAQsResponse {
    data: FAQ[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
}

export interface EarningsData {
    _id: {
        courseId: string;
        courseName: string;
        category: string;
    };
    studentsEnrolled: number;
    totalEarning: number;
}

export interface EarningsResponse {
    data: EarningsData[];
}
