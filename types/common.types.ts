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

export interface Subscription {
    _id: string;
    userId: string;
    subscriptionId: {
        _id: string;
        name: string;
        productId: string;
        amount: number;
        duration: number;
        type: string;
        accessToFreeCourse: boolean;
        advancedCoins: boolean;
        advancedCommunityAccess: boolean;
        aiLearning: boolean;
        annual: number;
        basicCoins: boolean;
        basicCommunityAccess: boolean;
        completionCertificate: boolean;
        description: string;
        dmAccess: boolean;
        limitedLiveWorkshops: boolean;
        moneybackGuarantee: boolean;
        offlineDownloads: boolean;
        podcastAccess: boolean;
        premiumCertificate: boolean;
        priortySupport: boolean;
        purchaseIndCourse: boolean;
        unlimitedCourses: boolean;
        unlimitedLiveWorkshops: boolean;
        createdAt: string;
        updatedAt: string;
        __v: number;
    };
    trial: boolean;
    expire: boolean;
    expiresAt: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
}

export interface UserProfile {
    _id: string;
    connectAccountStatus: boolean;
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
    subscription?: Subscription;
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

// Notification types
export interface Notification {
    _id: string;
    title: string;
    message: string;
    type: 'coins_earned' | 'like' | 'review' | 'course_published' | 'course_purchased' | 'other';
    read: boolean;
    createdAt: string;
    updatedAt: string;
    isDeleted: boolean;
    from: any;
    to: {
        _id: string;
        name: string;
        image: string | null;
        bio: string | null;
    };
    refId?: string;
    __v: number;
}

export interface NotificationsResponse {
    data: Notification[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
}

export interface DeleteNotificationsRequest {
    _ids: string[];
}

export interface ReadNotificationsRequest {
    _ids: string[];
}

export interface NotificationFilters {
    type?: 'read' | 'unread';
    search?: string;
    page?: number;
    limit?: number;
}
