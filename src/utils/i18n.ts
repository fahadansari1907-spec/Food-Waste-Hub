import type { LanguageCode } from '../types/hub';

export interface AppStrings {
  brandName: string;
  common: {
    detect: string;
    detecting: string;
    location: string;
    cityOrArea: string;
    foodType: string;
    quantity: string;
    cancel: string;
    confirm: string;
    deleteLabel: string;
    deleting: string;
    refresh: string;
    loadMore: string;
    loadingMore: string;
    verifiedSources: string;
  };
  nav: {
    home: string;
    impact: string;
    health: string;
    portions: string;
    donation: string;
    animals: string;
    pulse: string;
    ledger: string;
    settings: string;
  };
  kpi: {
    foodSaved: string;
    peopleFed: string;
    donationsLogged: string;
    unitItemsSuffix: string;
  };
  home: {
    welcomePrefix: string;
    subtitle: string;
    privateNotice: string;
    milestonesHeading: string;
    recentHistoryHeading: string;
    viewFullHistory: string;
    analyzeImpactCta: string;
    donateFoodCta: string;
    checkHealthCta: string;
    personalStatus: string;
    unlockedSuffix: string;
    unlockedBadge: string;
    emptyHistory: string;
    logFirstDonation: string;
    peopleReachLabel: string;
    tiers: {
      starter: string;
      starterNext: string;
      sprout: string;
      protector: string;
      steward: string;
      guardian: string;
      maxReached: string;
      ptsTo: string;
    };
    achievements: {
      firstRescue: { title: string; desc: string; celebration: string; unit: string };
      fiveDonations: { title: string; desc: string; celebration: string; unit: string };
      tenDonations: { title: string; desc: string; celebration: string; unit: string };
      tenKg: { title: string; desc: string; celebration: string; unit: string };
      nourisher: { title: string; desc: string; celebration: string; unit: string };
      animalAlly: { title: string; desc: string; celebration: string; unit: string };
    };
  };
  impact: {
    title: string;
    subtitle: string;
    foodPlaceholder: string;
    quantityPlaceholder: string;
    autoSaveLabel: string;
    autoSaveHint: string;
    analyzeCta: string;
    analyzing: string;
    potentialReach: string;
    peoplePrefix: string;
    peopleSuffix: string;
    waterFootprint: string;
    waterSuffix: string;
    environmentalCost: string;
    recordedNotice: string;
    notSavedNotice: string;
    savedBtn: string;
    saveBtn: string;
    savingBtn: string;
    donateThisFood: string;
    checkAnimalFeeding: string;
  };
  health: {
    title: string;
    subtitle: string;
    productName: string;
    productPlaceholder: string;
    locationLabel: string;
    uploadPrompt: string;
    optimizingImage: string;
    photoReady: string;
    checkCta: string;
    checking: string;
    healthScore: string;
    ingredientsToWatch: string;
    noHarmful: string;
    localAlternatives: string;
    healthEffects: string;
    liveContextTitle: string;
    shareBtn: string;
    sharedStatus: string;
    statusLabels: {
      Healthy: string;
      'Moderately Healthy': string;
      Unhealthy: string;
    };
  };
  portions: {
    title: string;
    subtitle: string;
    age: string;
    weightKg: string;
    activityLevel: string;
    low: string;
    moderate: string;
    high: string;
    locationOptional: string;
    localMealsPlaceholder: string;
    calculateCta: string;
    calculating: string;
    dailyCalories: string;
    suggestedPortions: string;
    healthAdvice: string;
  };
  donation: {
    title: string;
    subtitle: string;
    foodPlaceholder: string;
    quantityPlaceholder: string;
    condition: string;
    fresh: string;
    cooked: string;
    packaged: string;
    checkSafetyCta: string;
    checkingSafety: string;
    findFoodBanksCta: string;
    searchingFoodBanks: string;
    nearbyTitle: string;
    safeHeading: string;
    unsafeHeading: string;
    precautions: string;
    requestPickup: string;
    pickupLogged: string;
    shareDonation: string;
    pickupSuccessTitle: string;
    pickupSuccessDesc: string;
    tryAnimalFeeding: string;
  };
  animals: {
    title: string;
    subtitle: string;
    foodPrompt: string;
    foodPlaceholder: string;
    quantityPlaceholder: string;
    locationLabel: string;
    suggestCta: string;
    analyzing: string;
    findSheltersCta: string;
    searchingShelters: string;
    nearbyTitle: string;
    notSafeTitle: string;
    precautionLabel: string;
    donateHeading: string;
    requestPickup: string;
    pickupLogged: string;
    shareDonation: string;
    pickupSuccessDesc: string;
  };
  pulse: {
    title: string;
    subtitle: string;
    composerPlaceholder: string;
    locationPlaceholder: string;
    addLocation: string;
    hideLocation: string;
    postCta: string;
    posting: string;
    retry: string;
    empty: string;
    reply: string;
    replyPlaceholder: string;
    send: string;
    searchPlaceholder: string;
    filterAll: string;
    filterCommunity: string;
    noFilteredMatches: string;
  };
  ledger: {
    title: string;
    subtitle: string;
    all: string;
    impact: string;
    donations: string;
    emptyTitle: string;
    emptyDesc: string;
    savedImpactHeading: string;
    loggedDonationsHeading: string;
    peoplePotential: string;
    waterLabel: string;
    humanLabel: string;
    animalLabel: string;
    pickupRequested: string;
    unitCountLabel: string;
    linkedToImpact: string;
    pickupWindowLabel: string;
    pickupWindowPlaceholder: string;
    shelterLabel: string;
    shelterPlaceholder: string;
    schedulePickupCta: string;
    markCompletedCta: string;
    updatingStatus: string;
    pickupStatusLabels: {
      none: string;
      pending: string;
      scheduled: string;
      completed: string;
    };
    searchPlaceholder: string;
    noImpactFilter: string;
    noDonationFilter: string;
    noSearchMatches: string;
  };
  settings: {
    title: string;
    subtitle: string;
    appearanceTitle: string;
    darkModeLabel: string;
    darkModeDesc: string;
    darkOn: string;
    lightOn: string;
    languageTitle: string;
    languageDesc: string;
    defaultLocationTitle: string;
    defaultLocationDesc: string;
    defaultLocationPlaceholder: string;
    workflowTitle: string;
    autoSaveLabel: string;
    autoSaveDesc: string;
    historyTitle: string;
    historyDesc: string;
    donationsUnit: string;
    savedUnit: string;
    openHistoryCta: string;
    accountTitle: string;
    signOutCta: string;
    dangerTitle: string;
    deleteAccountDesc: string;
    deleteAccountCta: string;
    typeDeletePrompt: string;
    typeDeletePlaceholder: string;
    permanentlyDelete: string;
    deletingAccount: string;
  };
  login: {
    heroHeadline: string;
    heroDesc: string;
    impactFeatureTitle: string;
    impactFeatureDesc: string;
    searchFeatureTitle: string;
    searchFeatureDesc: string;
    routingFeatureTitle: string;
    routingFeatureDesc: string;
    welcomeBack: string;
    createAccountTitle: string;
    resetTitle: string;
    signInDesc: string;
    signUpDesc: string;
    resetDesc: string;
    signInTab: string;
    createAccountTab: string;
    fullNameLabel: string;
    emailLabel: string;
    passwordLabel: string;
    forgotPassword: string;
    signInBtn: string;
    signingIn: string;
    createAccountBtn: string;
    creatingAccount: string;
    sendResetBtn: string;
    sendingReset: string;
    backToSignIn: string;
    orContinueWith: string;
    continueGoogle: string;
    connectingGoogle: string;
    errors: {
      invalidEmail: string;
      userDisabled: string;
      invalidCredential: string;
      emailInUse: string;
      weakPassword: string;
      tooManyRequests: string;
      popupClosed: string;
      popupBlocked: string;
      operationNotAllowed: string;
      genericAuthError: string;
      enterValidEmail: string;
      resetSent: string;
      nameRequired: string;
    };
  };
  share: {
    healthTemplate: string;
    donationTemplate: string;
    animalTemplate: string;
    sharedAndLogged: string;
    impactCommunityLabel: string;
    mealsLabel: string;
    animalHelpLabel: string;
  };
  errors: {
    impactFailed: string;
    saveLedgerFailed: string;
    healthFailed: string;
    imageProcessFailed: string;
    portionFailed: string;
    donationSafetyFailed: string;
    animalFailed: string;
    shelterSearchFailed: string;
    locationRequired: string;
    geoUnsupported: string;
    geoFailed: string;
    pulseLoadFailed: string;
    storyPostFailed: string;
    storyLikeFailed: string;
    storyDeleteFailed: string;
    replyPostFailed: string;
    replyDeleteFailed: string;
    ledgerLoadFailed: string;
    deleteFailed: string;
    pickupRecordFailed: string;
    pickupUpdateFailed: string;
    accountDeleteFailed: string;
    shareFailed: string;
    portionValidation: string;
  };
}

export const LANGUAGE_OPTIONS: Array<{ code: LanguageCode; label: string; nativeLabel: string }> = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español' },
  { code: 'fr', label: 'French', nativeLabel: 'Français' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية' },
];

const DICTIONARY: Record<LanguageCode, AppStrings> = {
  en: {
    brandName: 'Food Waste Hub',
    common: {
      detect: 'Detect',
      detecting: 'Detecting...',
      location: 'Location',
      cityOrArea: 'City or Area',
      foodType: 'Food Type',
      quantity: 'Quantity',
      cancel: 'Cancel',
      confirm: 'Confirm',
      deleteLabel: 'Delete',
      deleting: 'Deleting...',
      refresh: 'Refresh',
      loadMore: 'Load More',
      loadingMore: 'Loading more...',
      verifiedSources: 'Verified Sources',
    },
    nav: {
      home: 'Home',
      impact: 'Impact',
      health: 'Health',
      portions: 'Portions',
      donation: 'Donate',
      animals: 'Animals',
      pulse: 'Pulse',
      ledger: 'History',
      settings: 'Settings',
    },
    kpi: {
      foodSaved: 'Food Saved (Weight)',
      peopleFed: 'People Potentially Fed',
      donationsLogged: 'Donations Logged',
      unitItemsSuffix: 'unit items (meals/loaves)',
    },
    home: {
      welcomePrefix: 'Welcome back,',
      subtitle:
        'Your private impact summary, personal achievements, and recent rescued meal history.',
      privateNotice: 'Private to your account — only you can see your achievements and milestones.',
      milestonesHeading: 'Personal Milestones & Achievements',
      recentHistoryHeading: 'Recent Personal History',
      viewFullHistory: 'View Full History',
      analyzeImpactCta: 'Analyze Impact',
      donateFoodCta: 'Donate Food',
      checkHealthCta: 'Check Product Health',
      personalStatus: 'Personal Status',
      unlockedSuffix: 'milestones unlocked',
      unlockedBadge: 'Unlocked',
      emptyHistory:
        'No personal entries saved yet. Your future donations and saved impact analyses will appear right here.',
      logFirstDonation: 'Log First Donation',
      peopleReachLabel: 'people reach',
      tiers: {
        starter: 'Seedling Starter',
        starterNext: 'Log 1 saved meal or donation to begin',
        sprout: 'Sprout Contributor',
        protector: 'Meal Protector',
        steward: 'Community Steward',
        guardian: 'Harvest Guardian',
        maxReached: 'Max Tier Reached',
        ptsTo: 'pts to',
      },
      achievements: {
        firstRescue: {
          title: 'First Food Rescue',
          desc: 'Save your first impact entry or food donation to your ledger.',
          celebration: 'You took your first measurable step against food waste!',
          unit: 'entry',
        },
        fiveDonations: {
          title: 'Steady Giver',
          desc: 'Complete 5 food donations for neighbors or shelters.',
          celebration: 'You donated 5 times — building a steady habit of sharing!',
          unit: 'donations',
        },
        tenDonations: {
          title: '10 Donations Milestone',
          desc: 'Log 10 food donations in your personal ledger.',
          celebration: 'You donated 10 times! Thank you for keeping good food on plates.',
          unit: 'donations',
        },
        tenKg: {
          title: '10 kg Saved Club',
          desc: 'Divert at least 10 kg of measured food from waste.',
          celebration: 'Over 10 kg saved from landfills — an outstanding environmental win!',
          unit: 'kg',
        },
        nourisher: {
          title: 'Community Nourisher',
          desc: 'Reach 25 people potentially fed across your saved entries.',
          celebration: 'Your entries represent 25+ meals kept ready for people in need!',
          unit: 'people',
        },
        animalAlly: {
          title: 'Animal Shelter Ally',
          desc: 'Log a safe surplus food donation for local animals or shelters.',
          celebration: 'You helped care for local animals with safe surplus nutrition!',
          unit: 'donation',
        },
      },
    },
    impact: {
      title: 'Food Waste Impact Analyzer',
      subtitle:
        'Explore the water and carbon cost of wasted food, and choose when to record rescued meals in your impact ledger.',
      foodPlaceholder: 'e.g. Rice, Bread, Apples',
      quantityPlaceholder: 'e.g. 2 kg, 500 g, 5 loaves',
      autoSaveLabel: 'Save to my impact ledger automatically',
      autoSaveHint: 'Leave off to run hypothetical checks without changing your saved totals.',
      analyzeCta: 'Analyze Impact',
      analyzing: 'Analyzing...',
      potentialReach: 'Potential Reach',
      peoplePrefix: 'Could feed',
      peopleSuffix: 'people',
      waterFootprint: 'Water Footprint',
      waterSuffix: 'of water used',
      environmentalCost: 'Environmental Cost',
      recordedNotice: 'Recorded in your personal impact ledger.',
      notSavedNotice: 'Not yet added to your saved dashboard totals.',
      savedBtn: 'Saved to Ledger',
      saveBtn: 'Save to my impact ledger',
      savingBtn: 'Saving...',
      donateThisFood: 'Donate This Food',
      checkAnimalFeeding: 'Check Animal Feeding',
    },
    health: {
      title: 'Product Health & Safety Analyzer',
      subtitle:
        'Analyze ingredients, check live food safety & recall updates via Google Search, and find local healthy swaps.',
      productName: 'Product Name',
      productPlaceholder: 'e.g. Packaged Potato Chips, Instant Noodles',
      locationLabel: 'Location (For local swaps)',
      uploadPrompt: 'Upload or take a product photo (auto-compressed)',
      optimizingImage: 'Optimizing image...',
      photoReady: 'Optimized photo ready for upload',
      checkCta: 'Check Health Impact',
      checking: 'Analyzing Product & Live Data...',
      healthScore: 'Health Score',
      ingredientsToWatch: 'Ingredients to Watch',
      noHarmful: 'No major harmful additives flagged.',
      localAlternatives: 'Local Healthy Alternatives',
      healthEffects: 'Health Effects',
      liveContextTitle: 'Live Safety & Nutrition Context (Google Search)',
      shareBtn: 'Share to Community Pulse',
      sharedStatus: 'Shared to Community Pulse.',
      statusLabels: {
        Healthy: 'Healthy',
        'Moderately Healthy': 'Moderately Healthy',
        Unhealthy: 'Unhealthy',
      },
    },
    portions: {
      title: 'Smart Portion Calculator',
      subtitle:
        'Calculate personalized daily calorie targets and balanced local portions to cook only what you need.',
      age: 'Age',
      weightKg: 'Weight (kg)',
      activityLevel: 'Activity Level',
      low: 'Low',
      moderate: 'Moderate',
      high: 'High',
      locationOptional: 'Location (Optional)',
      localMealsPlaceholder: 'For local meals',
      calculateCta: 'Calculate Portions',
      calculating: 'Calculating...',
      dailyCalories: 'Daily Calorie Needs',
      suggestedPortions: 'Suggested Portions',
      healthAdvice: 'Health Advice',
    },
    donation: {
      title: 'Leftover Food Donation System',
      subtitle:
        'Verify donation safety, discover nearby food banks via Google Search, and log your pickup.',
      foodPlaceholder: 'e.g. Cooked Rice & Dal',
      quantityPlaceholder: 'e.g. 5 kg, 20 meals',
      condition: 'Condition',
      fresh: 'Fresh',
      cooked: 'Cooked',
      packaged: 'Packaged',
      checkSafetyCta: 'Check Donation Safety',
      checkingSafety: 'Checking Safety...',
      findFoodBanksCta: 'Find Nearby Food Banks',
      searchingFoodBanks: 'Searching Food Banks...',
      nearbyTitle: 'Nearby Food Banks & Kitchens',
      safeHeading: 'Safe for Human Donation',
      unsafeHeading: 'Not Recommended for Human Donation',
      precautions: 'Handling Precautions',
      requestPickup: 'Request Pickup',
      pickupLogged: 'Pickup Logged',
      shareDonation: 'Share Donation',
      pickupSuccessTitle: 'Pickup Logged',
      pickupSuccessDesc:
        'Your donation has been saved to your ledger and queued for local collection.',
      tryAnimalFeeding: 'Check Animal Feeding Instead',
    },
    animals: {
      title: 'Animal Feeding Suggestion',
      subtitle:
        'Check which animals can safely eat surplus food and locate nearby shelters via Google Search.',
      foodPrompt: 'What food do you have?',
      foodPlaceholder: 'e.g. Vegetable peels',
      quantityPlaceholder: 'e.g. 500 g, 1 kg',
      locationLabel: 'Location (for shelters)',
      suggestCta: 'Get Feeding Suggestions',
      analyzing: 'Analyzing Suggestions...',
      findSheltersCta: 'Find Nearby Animal Shelters',
      searchingShelters: 'Searching Shelters...',
      nearbyTitle: 'Nearby Animal Shelters & Rescues',
      notSafeTitle: 'Not Safe for Animals',
      precautionLabel: 'Precaution:',
      donateHeading: 'Donate for Animal Institutions',
      requestPickup: 'Request Pickup',
      pickupLogged: 'Pickup Logged',
      shareDonation: 'Share Donation',
      pickupSuccessDesc:
        'Your animal feeding donation has been recorded and routed for local shelter collection.',
    },
    pulse: {
      title: 'Community Pulse',
      subtitle: 'Real stories and updates persisted across the Food Waste Hub community.',
      composerPlaceholder: 'Share a donation update, a health win, or a waste-saving tip...',
      locationPlaceholder: 'Add city or neighborhood (e.g. Downtown)',
      addLocation: 'Add location',
      hideLocation: 'Hide location',
      postCta: 'Post Story',
      posting: 'Posting...',
      retry: 'Retry Loading',
      empty: 'No community stories yet. Share the first update above.',
      reply: 'Reply',
      replyPlaceholder: 'Write a reply...',
      send: 'Send',
      searchPlaceholder: 'Search stories, food, or city...',
      filterAll: 'All',
      filterCommunity: 'Community',
      noFilteredMatches: 'No stories match this filter or search.',
    },
    ledger: {
      title: 'Personal Impact Ledger',
      subtitle: 'Inspect and manage your saved waste impact entries and donation logs.',
      all: 'All',
      impact: 'Impact',
      donations: 'Donations',
      emptyTitle: 'No ledger records saved yet',
      emptyDesc:
        'Save an analysis in the Impact tab or log a human/animal food donation to see your entries here.',
      savedImpactHeading: 'Saved Impact Entries',
      loggedDonationsHeading: 'Logged Food Donations',
      peoplePotential: 'people potential',
      waterLabel: 'water',
      humanLabel: 'Human Donation',
      animalLabel: 'Animal Shelter',
      pickupRequested: 'Pickup requested',
      unitCountLabel: 'unit count',
      linkedToImpact: 'Deduplicated with Impact log',
      pickupWindowLabel: 'Pickup window',
      pickupWindowPlaceholder: 'e.g., Today 4:00 PM – 6:00 PM',
      shelterLabel: 'Shelter / NGO',
      shelterPlaceholder: 'Optional food bank or shelter name',
      schedulePickupCta: 'Mark Scheduled',
      markCompletedCta: 'Mark Completed',
      updatingStatus: 'Updating...',
      pickupStatusLabels: {
        none: 'Logged only',
        pending: 'Pickup Pending',
        scheduled: 'Pickup Scheduled',
        completed: 'Pickup Completed',
      },
      searchPlaceholder: 'Search food, location, or shelter...',
      noImpactFilter: 'No saved impact analyses yet.',
      noDonationFilter: 'No food donations logged yet.',
      noSearchMatches: 'No matching records found.',
    },
    settings: {
      title: 'Settings',
      subtitle: 'Manage appearance, language, donation history, and account controls.',
      appearanceTitle: 'Appearance',
      darkModeLabel: 'Dark Mode',
      darkModeDesc: 'Switch between formal light paper surfaces and deep slate dark mode.',
      darkOn: 'Dark On',
      lightOn: 'Light On',
      languageTitle: 'Language',
      languageDesc: 'Choose the display and AI response language across the app.',
      defaultLocationTitle: 'Default City or Area',
      defaultLocationDesc: 'Auto-fills location across Health, Portions, Donation, and Shelter tabs.',
      defaultLocationPlaceholder: 'e.g. Lucknow, Chicago, Madrid',
      workflowTitle: 'Analyzer Preferences',
      autoSaveLabel: 'Auto-save Impact Analyzer results',
      autoSaveDesc: 'Automatically add analyzed waste estimates to your personal impact ledger.',
      historyTitle: 'History of Donations & Impact',
      historyDesc: 'Review or remove entries from your personal food waste and donation ledger.',
      donationsUnit: 'donations',
      savedUnit: 'saved',
      openHistoryCta: 'Open Donation History',
      accountTitle: 'Account & Session',
      signOutCta: 'Log Out',
      dangerTitle: 'Delete Account',
      deleteAccountDesc:
        'Permanently delete your account, personal impact logs, and donation history.',
      deleteAccountCta: 'Delete Account',
      typeDeletePrompt:
        'Type DELETE below to permanently erase your account and personal records.',
      typeDeletePlaceholder: 'Type DELETE',
      permanentlyDelete: 'Permanently Delete',
      deletingAccount: 'Deleting Account...',
    },
    login: {
      heroHeadline: 'Every rescued meal stays on the table, not in landfills.',
      heroDesc:
        'Track the water and carbon footprint of saved food, verify product safety with live search grounding, and route surplus meals to verified local shelters.',
      impactFeatureTitle: 'Impact Tracking',
      impactFeatureDesc: 'Saved kg & water ledger',
      searchFeatureTitle: 'Live Search',
      searchFeatureDesc: 'Real-time recall checks',
      routingFeatureTitle: 'Local Routing',
      routingFeatureDesc: 'Verified food & pet shelters',
      welcomeBack: 'Welcome back',
      createAccountTitle: 'Create your account',
      resetTitle: 'Reset your password',
      signInDesc: 'Sign in to access analyzers, track food saved, and share updates.',
      signUpDesc: 'Join the community saving surplus food and reducing waste.',
      resetDesc: 'Enter your email address and we will send a password reset link.',
      signInTab: 'Sign In',
      createAccountTab: 'Create Account',
      fullNameLabel: 'Full name',
      emailLabel: 'Email address',
      passwordLabel: 'Password',
      forgotPassword: 'Forgot password?',
      signInBtn: 'Sign in with Email',
      signingIn: 'Signing in...',
      createAccountBtn: 'Create Account',
      creatingAccount: 'Creating account...',
      sendResetBtn: 'Send Reset Link',
      sendingReset: 'Sending reset link...',
      backToSignIn: 'Back to Sign In',
      orContinueWith: 'or continue with',
      continueGoogle: 'Continue with Google',
      connectingGoogle: 'Connecting to Google...',
      errors: {
        invalidEmail: 'Please enter a valid email address.',
        userDisabled: 'This account has been disabled. Contact support for help.',
        invalidCredential: 'Incorrect email or password. Please check your credentials and try again.',
        emailInUse: 'An account with this email already exists. Try signing in instead.',
        weakPassword: 'Password must be at least 6 characters long.',
        tooManyRequests: 'Too many failed attempts. Please wait a moment before trying again.',
        popupClosed: 'Google sign-in popup was closed before finishing.',
        popupBlocked: 'Your browser blocked the Google sign-in popup. Please allow popups and try again.',
        operationNotAllowed: 'Email/Password sign-in is not enabled yet. You can use Google Sign-In below.',
        genericAuthError: 'Unable to authenticate. Please try again.',
        enterValidEmail: 'Please enter a valid email address.',
        resetSent: 'Password reset email sent. Check your inbox for next steps.',
        nameRequired: 'Please enter your full name to create an account.',
      },
    },
    share: {
      healthTemplate: 'Checked {product} on Food Waste Hub. Health Score: {score}/100 ({status}).',
      donationTemplate:
        'Donating {quantity} of {food} ({condition}) through Food Waste Hub. Estimated to feed {people} people in {location}.',
      animalTemplate:
        'Surplus food ({quantity} of {food}) available for animal feeding through Food Waste Hub in {location}.',
      sharedAndLogged: 'Shared to Community Pulse and logged to your ledger.',
      impactCommunityLabel: 'Community Story',
      mealsLabel: 'meals',
      animalHelpLabel: 'Animal Help',
    },
    errors: {
      impactFailed: 'Failed to analyze food impact. Please try again.',
      saveLedgerFailed: 'Failed to save entry to your impact ledger.',
      healthFailed: 'Failed to analyze product health. Please try again.',
      imageProcessFailed: 'Could not process the selected image.',
      portionFailed: 'Failed to calculate portions. Please try again.',
      donationSafetyFailed: 'Failed to analyze donation safety. Please try again.',
      animalFailed: 'Failed to suggest animal feeding. Please try again.',
      shelterSearchFailed: 'Could not search nearby centers.',
      locationRequired: 'Enter or detect your location first to find nearby centers.',
      geoUnsupported: 'Geolocation is not supported by your browser.',
      geoFailed: 'Could not detect location. Please enter your city manually.',
      pulseLoadFailed: 'Unable to load community stories.',
      storyPostFailed: 'Failed to publish story.',
      storyLikeFailed: 'Failed to update like.',
      storyDeleteFailed: 'Failed to delete story.',
      replyPostFailed: 'Failed to post reply.',
      replyDeleteFailed: 'Failed to delete reply.',
      ledgerLoadFailed: 'Unable to load your saved ledger.',
      deleteFailed: 'Failed to delete entry.',
      pickupRecordFailed: 'Could not record pickup request.',
      pickupUpdateFailed: 'Could not update pickup status.',
      accountDeleteFailed: 'Unable to delete account right now. Please try again.',
      shareFailed: 'Could not share to Community Pulse.',
      portionValidation: 'Enter a valid age (1–120) and weight in kg (1–400).',
    },
  },
  hi: {
    brandName: 'Food Waste Hub',
    common: {
      detect: 'खोजें',
      detecting: 'खोज रहे हैं...',
      location: 'स्थान',
      cityOrArea: 'शहर या क्षेत्र',
      foodType: 'भोजन का प्रकार',
      quantity: 'मात्रा',
      cancel: 'रद्द करें',
      confirm: 'पुष्टि करें',
      deleteLabel: 'हटाएं',
      deleting: 'हटा रहे हैं...',
      refresh: 'रीफ़्रेश करें',
      loadMore: 'और लोड करें',
      loadingMore: 'और लोड हो रहा है...',
      verifiedSources: 'सत्यापित स्रोत',
    },
    nav: {
      home: 'होम',
      impact: 'प्रभाव',
      health: 'स्वास्थ्य',
      portions: 'मात्रा',
      donation: 'दान',
      animals: 'पशु आहार',
      pulse: 'समुदाय',
      ledger: 'इतिहास',
      settings: 'सेटिंग्स',
    },
    kpi: {
      foodSaved: 'बचाया गया भोजन (वजन)',
      peopleFed: 'संभावित लाभार्थी',
      donationsLogged: 'कुल दान',
      unitItemsSuffix: 'यूनिट (भोजन/रोटी)',
    },
    home: {
      welcomePrefix: 'वापसी पर स्वागत है,',
      subtitle: 'आपका निजी प्रभाव सारांश, उपलब्धियां और हाल का दान इतिहास।',
      privateNotice: 'यह केवल आपके लिए निजी है — आपकी उपलब्धियां अन्य उपयोगकर्ताओं को नहीं दिखतीं।',
      milestonesHeading: 'निजी उपलब्धियां और मील के पत्थर',
      recentHistoryHeading: 'हाल का निजी इतिहास',
      viewFullHistory: 'पूरा इतिहास देखें',
      analyzeImpactCta: 'प्रभाव जांचें',
      donateFoodCta: 'भोजन दान करें',
      checkHealthCta: 'उत्पाद स्वास्थ्य जांचें',
      personalStatus: 'निजी स्थिति',
      unlockedSuffix: 'उपलब्धियां अनलॉक',
      unlockedBadge: 'अनलॉक',
      emptyHistory: 'अभी कोई निजी रिकॉर्ड सहेजा नहीं गया है। आपके दान और प्रभाव विश्लेषण यहां दिखेंगे।',
      logFirstDonation: 'पहला दान लॉग करें',
      peopleReachLabel: 'लोगों तक पहुंच',
      tiers: {
        starter: 'नया योगदानकर्ता',
        starterNext: 'शुरू करने के लिए 1 भोजन बचत या दान लॉग करें',
        sprout: 'अंकुर सहयोगी',
        protector: 'भोजन रक्षक',
        steward: 'समुदाय संरक्षक',
        guardian: 'फसल प्रहरी',
        maxReached: 'उच्चतम स्तर प्राप्त',
        ptsTo: 'अंक शेष:',
      },
      achievements: {
        firstRescue: {
          title: 'पहला भोजन बचाव',
          desc: 'अपने इतिहास में पहला प्रभाव या भोजन दान सहेजें।',
          celebration: 'आपने भोजन की बर्बादी रोकने की पहली बड़ी शुरुआत की!',
          unit: 'रिकॉर्ड',
        },
        fiveDonations: {
          title: 'नियमित दानदाता',
          desc: 'जरूरतमंदों या आश्रयों के लिए 5 भोजन दान पूरे करें।',
          celebration: 'आपने 5 बार दान किया — मदद करने की शानदार आदत!',
          unit: 'दान',
        },
        tenDonations: {
          title: '10 दान मील का पत्थर',
          desc: 'अपने निजी इतिहास में 10 भोजन दान लॉग करें।',
          celebration: 'आपने 10 बार दान किया! भोजन को थाली तक पहुंचाने के लिए धन्यवाद।',
          unit: 'दान',
        },
        tenKg: {
          title: '10 किग्रा बचत क्लब',
          desc: 'कम से कम 10 किग्रा भोजन को बर्बाद होने से बचाएं।',
          celebration: '10 किग्रा से अधिक भोजन बचाया — पर्यावरण के लिए बड़ी जीत!',
          unit: 'किग्रा',
        },
        nourisher: {
          title: 'समुदाय पोषक',
          desc: 'अपने सहेजे गए रिकॉर्ड से 25 लोगों तक संभावित पहुंच बनाएं।',
          celebration: 'आपके योगदान से 25+ लोगों का भोजन सुरक्षित हुआ!',
          unit: 'लोग',
        },
        animalAlly: {
          title: 'पशु आश्रय मित्र',
          desc: 'स्थानीय जानवरों या आश्रयों के लिए सुरक्षित भोजन दान लॉग करें।',
          celebration: 'आपने सुरक्षित पोषण के साथ स्थानीय पशुओं की मदद की!',
          unit: 'दान',
        },
      },
    },
    impact: {
      title: 'खाद्य अपशिष्ट प्रभाव विश्लेषक',
      subtitle: 'बर्बाद भोजन की पानी और पर्यावरणीय लागत देखें, और अपने खाते में सहेजें।',
      foodPlaceholder: 'जैसे: चावल, रोटी, सेब',
      quantityPlaceholder: 'जैसे: 2 kg, 500 g, 5 रोटी',
      autoSaveLabel: 'मेरे प्रभाव इतिहास में स्वतः सहेजें',
      autoSaveHint: 'बिना कुल आंकड़े बदले परीक्षण करने के लिए इसे बंद रखें।',
      analyzeCta: 'प्रभाव का विश्लेषण करें',
      analyzing: 'विश्लेषण हो रहा है...',
      potentialReach: 'संभावित पहुंच',
      peoplePrefix: 'लगभग',
      peopleSuffix: 'लोगों का पेट भर सकता है',
      waterFootprint: 'पानी की खपत',
      waterSuffix: 'पानी उपयोग हुआ',
      environmentalCost: 'पर्यावरणीय प्रभाव',
      recordedNotice: 'आपके निजी प्रभाव इतिहास में सहेजा गया।',
      notSavedNotice: 'अभी तक आपके सहेजे गए आंकड़ों में नहीं जोड़ा गया।',
      savedBtn: 'इतिहास में सहेजा गया',
      saveBtn: 'मेरे प्रभाव इतिहास में सहेजें',
      savingBtn: 'सहेज रहे हैं...',
      donateThisFood: 'यह भोजन दान करें',
      checkAnimalFeeding: 'पशु आहार जांचें',
    },
    health: {
      title: 'उत्पाद स्वास्थ्य और सुरक्षा विश्लेषक',
      subtitle: 'सामग्री जांचें, Google Search से ताजा सुरक्षा जानकारी देखें और स्थानीय विकल्प पाएं।',
      productName: 'उत्पाद का नाम',
      productPlaceholder: 'जैसे: पैकेट चिप्स, इंस्टेंट नूडल्स',
      locationLabel: 'स्थान (स्थानीय विकल्पों के लिए)',
      uploadPrompt: 'उत्पाद की फोटो अपलोड करें (स्वतः संपीड़ित)',
      optimizingImage: 'फोटो तैयार हो रही है...',
      photoReady: 'फोटो अपलोड के लिए तैयार है',
      checkCta: 'स्वास्थ्य प्रभाव जांचें',
      checking: 'उत्पाद और लाइव डेटा जांच रहे हैं...',
      healthScore: 'स्वास्थ्य स्कोर',
      ingredientsToWatch: 'सावधानी योग्य सामग्री',
      noHarmful: 'कोई प्रमुख हानिकारक तत्व नहीं मिला।',
      localAlternatives: 'स्थानीय स्वस्थ विकल्प',
      healthEffects: 'स्वास्थ्य प्रभाव',
      liveContextTitle: 'लाइव सुरक्षा और पोषण संदर्भ (Google Search)',
      shareBtn: 'समुदाय में साझा करें',
      sharedStatus: 'समुदाय पल्स में साझा किया गया।',
      statusLabels: {
        Healthy: 'स्वस्थ',
        'Moderately Healthy': 'मध्यम रूप से स्वस्थ',
        Unhealthy: 'अस्वास्थ्यकर',
      },
    },
    portions: {
      title: 'स्मार्ट मात्रा कैलकुलेटर',
      subtitle: 'अपनी दैनिक कैलोरी और स्थानीय भोजन की सही मात्रा जानें ताकि भोजन बर्बाद न हो।',
      age: 'आयु',
      weightKg: 'वजन (किग्रा)',
      activityLevel: 'गतिविधि स्तर',
      low: 'कम',
      moderate: 'मध्यम',
      high: 'अधिक',
      locationOptional: 'स्थान (वैकल्पिक)',
      localMealsPlaceholder: 'स्थानीय भोजन के लिए',
      calculateCta: 'मात्रा की गणना करें',
      calculating: 'गणना हो रही है...',
      dailyCalories: 'दैनिक कैलोरी आवश्यकता',
      suggestedPortions: 'सुझाई गई मात्रा',
      healthAdvice: 'स्वास्थ्य सलाह',
    },
    donation: {
      title: 'बचा हुआ भोजन दान प्रणाली',
      subtitle: 'भोजन की सुरक्षा जांचें, नजदीकी फूड बैंक खोजें और पिकअप लॉग करें।',
      foodPlaceholder: 'जैसे: पके हुए चावल और दाल',
      quantityPlaceholder: 'जैसे: 5 kg, 20 थाली',
      condition: 'स्थिति',
      fresh: 'ताजा',
      cooked: 'पका हुआ',
      packaged: 'पैकेटबंद',
      checkSafetyCta: 'दान सुरक्षा जांचें',
      checkingSafety: 'सुरक्षा जांच रहे हैं...',
      findFoodBanksCta: 'नजदीकी फूड बैंक खोजें',
      searchingFoodBanks: 'फूड बैंक खोज रहे हैं...',
      nearbyTitle: 'नजदीकी फूड बैंक और रसोई',
      safeHeading: 'मानव दान के लिए सुरक्षित',
      unsafeHeading: 'मानव दान के लिए अनुशंसित नहीं',
      precautions: 'सावधानियां',
      requestPickup: 'पिकअप अनुरोध करें',
      pickupLogged: 'पिकअप लॉग हुआ',
      shareDonation: 'दान साझा करें',
      pickupSuccessTitle: 'पिकअप लॉग हो गया',
      pickupSuccessDesc: 'आपका दान आपके इतिहास में सहेजा गया है।',
      tryAnimalFeeding: 'पशु आहार विकल्प जांचें',
    },
    animals: {
      title: 'पशु आहार सुझाव',
      subtitle: 'जानें कि कौन से जानवर बचा हुआ भोजन सुरक्षित खा सकते हैं और नजदीकी आश्रय खोजें।',
      foodPrompt: 'आपके पास कौन सा भोजन है?',
      foodPlaceholder: 'जैसे: सब्जियों के छिलके',
      quantityPlaceholder: 'जैसे: 500 g, 1 kg',
      locationLabel: 'स्थान (आश्रयों के लिए)',
      suggestCta: 'आहार सुझाव प्राप्त करें',
      analyzing: 'सुझाव जांच रहे हैं...',
      findSheltersCta: 'नजदीकी पशु आश्रय खोजें',
      searchingShelters: 'आश्रय खोज रहे हैं...',
      nearbyTitle: 'नजदीकी पशु आश्रय और गौशालाएं',
      notSafeTitle: 'जानवरों के लिए सुरक्षित नहीं',
      precautionLabel: 'सावधानी:',
      donateHeading: 'पशु संस्थाओं को दान करें',
      requestPickup: 'पिकअप अनुरोध करें',
      pickupLogged: 'पिकअप लॉग हुआ',
      shareDonation: 'दान साझा करें',
      pickupSuccessDesc: 'आपका पशु आहार दान आपके इतिहास में सहेजा गया है।',
    },
    pulse: {
      title: 'समुदाय पल्स',
      subtitle: 'Food Waste Hub समुदाय की वास्तविक कहानियां और अपडेट।',
      composerPlaceholder: 'दान अपडेट, स्वास्थ्य अनुभव या भोजन बचाने की टिप साझा करें...',
      locationPlaceholder: 'शहर या क्षेत्र जोड़ें',
      addLocation: 'स्थान जोड़ें',
      hideLocation: 'स्थान छुपाएं',
      postCta: 'पोस्ट करें',
      posting: 'पोस्ट हो रहा है...',
      retry: 'पुनः प्रयास करें',
      empty: 'अभी कोई कहानी नहीं है। ऊपर पहली पोस्ट साझा करें।',
      reply: 'जवाब दें',
      replyPlaceholder: 'जवाब लिखें...',
      send: 'भेजें',
      searchPlaceholder: 'कहानियां, भोजन या शहर खोजें...',
      filterAll: 'सभी',
      filterCommunity: 'समुदाय',
      noFilteredMatches: 'इस फ़िल्टर या खोज से कोई कहानी नहीं मिली।',
    },
    ledger: {
      title: 'निजी प्रभाव और दान इतिहास',
      subtitle: 'अपने सहेजे गए प्रभाव और भोजन दान रिकॉर्ड देखें और प्रबंधित करें।',
      all: 'सभी',
      impact: 'प्रभाव',
      donations: 'दान',
      emptyTitle: 'अभी कोई रिकॉर्ड सहेजा नहीं गया',
      emptyDesc: 'यहां रिकॉर्ड देखने के लिए प्रभाव विश्लेषण सहेजें या भोजन दान लॉग करें।',
      savedImpactHeading: 'सहेजे गए प्रभाव रिकॉर्ड',
      loggedDonationsHeading: 'लॉग किए गए भोजन दान',
      peoplePotential: 'संभावित लोग',
      waterLabel: 'पानी',
      humanLabel: 'मानव दान',
      animalLabel: 'पशु आश्रय',
      pickupRequested: 'पिकअप अनुरोधित',
      unitCountLabel: 'यूनिट गिनती',
      linkedToImpact: 'प्रभाव लॉग से जुड़ा (दोहरी गिनती नहीं)',
      pickupWindowLabel: 'पिकअप समय',
      pickupWindowPlaceholder: 'जैसे: आज शाम 4:00 – 6:00',
      shelterLabel: 'आश्रय / NGO',
      shelterPlaceholder: 'वैकल्पिक फूड बैंक या आश्रय नाम',
      schedulePickupCta: 'शेड्यूल करें',
      markCompletedCta: 'पूर्ण चिह्नित करें',
      updatingStatus: 'अपडेट हो रहा है...',
      pickupStatusLabels: {
        none: 'केवल लॉग किया गया',
        pending: 'पिकअप लंबित',
        scheduled: 'पिकअप शेड्यूल',
        completed: 'पिकअप पूर्ण',
      },
      searchPlaceholder: 'भोजन, स्थान या आश्रय खोजें...',
      noImpactFilter: 'अभी कोई सहेजा गया प्रभाव विश्लेषण नहीं है।',
      noDonationFilter: 'अभी कोई भोजन दान लॉग नहीं किया गया है।',
      noSearchMatches: 'कोई मेल खाने वाला रिकॉर्ड नहीं मिला।',
    },
    settings: {
      title: 'सेटिंग्स',
      subtitle: 'थीम, भाषा, दान इतिहास और खाता विकल्प प्रबंधित करें।',
      appearanceTitle: 'दिखावट',
      darkModeLabel: 'डार्क मोड',
      darkModeDesc: 'लाइट और डार्क थीम के बीच स्विच करें।',
      darkOn: 'डार्क चालू',
      lightOn: 'लाइट चालू',
      languageTitle: 'भाषा',
      languageDesc: 'ऐप और AI उत्तरों की भाषा चुनें।',
      defaultLocationTitle: 'डिफ़ॉल्ट शहर या क्षेत्र',
      defaultLocationDesc: 'स्वास्थ्य, मात्रा, दान और आश्रय टैब में स्थान स्वतः भरता है।',
      defaultLocationPlaceholder: 'जैसे: लखनऊ, दिल्ली, मुंबई',
      workflowTitle: 'विश्लेषक प्राथमिकताएं',
      autoSaveLabel: 'प्रभाव विश्लेषण स्वतः सहेजें',
      autoSaveDesc: 'विश्लेषित भोजन डेटा को स्वतः आपके खाते में जोड़ें।',
      historyTitle: 'दान और प्रभाव इतिहास',
      historyDesc: 'अपने सहेजे गए दान और प्रभाव लॉग देखें या हटाएं।',
      donationsUnit: 'दान',
      savedUnit: 'बचाया',
      openHistoryCta: 'दान इतिहास खोलें',
      accountTitle: 'खाता और सत्र',
      signOutCta: 'लॉग आउट',
      dangerTitle: 'खाता हटाएं',
      deleteAccountDesc: 'अपना खाता, प्रभाव लॉग और दान इतिहास स्थायी रूप से हटाएं।',
      deleteAccountCta: 'खाता हटाएं',
      typeDeletePrompt: 'अपना खाता और निजी रिकॉर्ड स्थायी रूप से हटाने के लिए नीचे DELETE लिखें।',
      typeDeletePlaceholder: 'DELETE लिखें',
      permanentlyDelete: 'स्थायी रूप से हटाएं',
      deletingAccount: 'खाता हटा रहे हैं...',
    },
    login: {
      heroHeadline: 'बचाया गया हर भोजन थाली में रहे, कचरे में नहीं।',
      heroDesc:
        'बचाए गए भोजन के पानी और पर्यावरण प्रभाव को ट्रैक करें, उत्पाद सुरक्षा जांचें और अतिरिक्त भोजन नजदीकी आश्रयों तक पहुंचाएं।',
      impactFeatureTitle: 'प्रभाव ट्रैकिंग',
      impactFeatureDesc: 'बचाए गए किग्रा और पानी का हिसाब',
      searchFeatureTitle: 'लाइव खोज',
      searchFeatureDesc: 'ताजा सुरक्षा और रिकॉल जांच',
      routingFeatureTitle: 'स्थानीय मदद',
      routingFeatureDesc: 'सत्यापित फूड और पशु आश्रय',
      welcomeBack: 'वापसी पर स्वागत है',
      createAccountTitle: 'अपना खाता बनाएं',
      resetTitle: 'पासवर्ड रीसेट करें',
      signInDesc: 'विश्लेषक उपयोग करने और अपना योगदान ट्रैक करने के लिए साइन इन करें।',
      signUpDesc: 'भोजन बचाने और बर्बादी कम करने वाले समुदाय से जुड़ें।',
      resetDesc: 'अपना ईमेल दर्ज करें और हम पासवर्ड रीसेट लिंक भेजेंगे।',
      signInTab: 'साइन इन',
      createAccountTab: 'खाता बनाएं',
      fullNameLabel: 'पूरा नाम',
      emailLabel: 'ईमेल पता',
      passwordLabel: 'पासवर्ड',
      forgotPassword: 'पासवर्ड भूल गए?',
      signInBtn: 'ईमेल से साइन इन करें',
      signingIn: 'साइन इन हो रहा है...',
      createAccountBtn: 'खाता बनाएं',
      creatingAccount: 'खाता बन रहा है...',
      sendResetBtn: 'रीसेट लिंक भेजें',
      sendingReset: 'लिंक भेजा जा रहा है...',
      backToSignIn: 'साइन इन पर लौटें',
      orContinueWith: 'या जारी रखें',
      continueGoogle: 'Google के साथ जारी रखें',
      connectingGoogle: 'Google से जुड़ रहे हैं...',
      errors: {
        invalidEmail: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
        userDisabled: 'यह खाता अक्षम कर दिया गया है। सहायता के लिए संपर्क करें।',
        invalidCredential: 'ईमेल या पासवर्ड गलत है। कृपया जांचें और पुनः प्रयास करें।',
        emailInUse: 'इस ईमेल से पहले से एक खाता मौजूद है। साइन इन करके देखें।',
        weakPassword: 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।',
        tooManyRequests: 'बहुत अधिक प्रयास हुए। कृपया थोड़ी देर बाद पुनः प्रयास करें।',
        popupClosed: 'Google साइन-इन पूरा होने से पहले बंद कर दिया गया।',
        popupBlocked: 'ब्राउज़र ने Google साइन-इन पॉपअप रोक दिया। कृपया पॉपअप अनुमति दें।',
        operationNotAllowed: 'ईमेल/पासवर्ड साइन-इन सक्षम नहीं है। नीचे Google से साइन इन करें।',
        genericAuthError: 'प्रमाणीकरण संभव नहीं हुआ। कृपया पुनः प्रयास करें।',
        enterValidEmail: 'कृपया मान्य ईमेल पता दर्ज करें।',
        resetSent: 'पासवर्ड रीसेट ईमेल भेजा गया। कृपया अपना इनबॉक्स देखें।',
        nameRequired: 'खाता बनाने के लिए कृपया अपना पूरा नाम दर्ज करें।',
      },
    },
    share: {
      healthTemplate: 'Food Waste Hub पर {product} की जांच की। स्वास्थ्य स्कोर: {score}/100 ({status})।',
      donationTemplate:
        'Food Waste Hub के माध्यम से {location} में {quantity} {food} ({condition}) दान कर रहे हैं — लगभग {people} लोगों के लिए भोजन।',
      animalTemplate:
        'Food Waste Hub के माध्यम से {location} में पशुओं के लिए अतिरिक्त भोजन ({quantity} {food}) उपलब्ध है।',
      sharedAndLogged: 'कम्युनिटी पल्स पर साझा किया गया और आपके इतिहास में जोड़ा गया।',
      impactCommunityLabel: 'समुदाय अपडेट',
      mealsLabel: 'भोजन',
      animalHelpLabel: 'पशु सहायता',
    },
    errors: {
      impactFailed: 'भोजन प्रभाव का विश्लेषण विफल रहा। कृपया पुनः प्रयास करें।',
      saveLedgerFailed: 'एंट्री आपके खाते में सहेजी नहीं जा सकी।',
      healthFailed: 'उत्पाद स्वास्थ्य विश्लेषण विफल रहा। कृपया पुनः प्रयास करें।',
      imageProcessFailed: 'चयनित छवि प्रोसेस नहीं हो सकी।',
      portionFailed: 'मात्रा की गणना विफल रही। कृपया पुनः प्रयास करें।',
      donationSafetyFailed: 'दान सुरक्षा जांच विफल रही। कृपया पुनः प्रयास करें।',
      animalFailed: 'पशु भोजन सुझाव विफल रहा। कृपया पुनः प्रयास करें।',
      shelterSearchFailed: 'नजदीकी केंद्र खोजने में समस्या आई।',
      locationRequired: 'नजदीकी केंद्र खोजने के लिए पहले स्थान दर्ज करें या खोजें।',
      geoUnsupported: 'आपका ब्राउज़र स्थान पहचान का समर्थन नहीं करता।',
      geoFailed: 'स्थान नहीं मिल सका। कृपया अपना शहर लिखें।',
      pulseLoadFailed: 'समुदाय की कहानियां लोड नहीं हो सकीं।',
      storyPostFailed: 'कहानी प्रकाशित नहीं हो सकी।',
      storyLikeFailed: 'पसंद अपडेट नहीं हो सकी।',
      storyDeleteFailed: 'कहानी हटाई नहीं जा सकी।',
      replyPostFailed: 'जवाब पोस्ट नहीं हो सका।',
      replyDeleteFailed: 'जवाब हटाया नहीं जा सका।',
      ledgerLoadFailed: 'आपका सहेजा गया इतिहास लोड नहीं हो सका।',
      deleteFailed: 'एंट्री हटाई नहीं जा सकी।',
      pickupRecordFailed: 'पिकअप अनुरोध सहेजा नहीं जा सका।',
      pickupUpdateFailed: 'पिकअप स्थिति अपडेट नहीं हो सकी।',
      accountDeleteFailed: 'अभी खाता हटाया नहीं जा सका। कृपया पुनः प्रयास करें।',
      shareFailed: 'कम्युनिटी पल्स पर साझा नहीं हो सका।',
      portionValidation: 'कृपया मान्य आयु (1–120) और वजन किग्रा (1–400) दर्ज करें।',
    },
  },
  es: {
    brandName: 'Food Waste Hub',
    common: {
      detect: 'Detectar',
      detecting: 'Detectando...',
      location: 'Ubicación',
      cityOrArea: 'Ciudad o zona',
      foodType: 'Tipo de comida',
      quantity: 'Cantidad',
      cancel: 'Cancelar',
      confirm: 'Confirmar',
      deleteLabel: 'Eliminar',
      deleting: 'Eliminando...',
      refresh: 'Actualizar',
      loadMore: 'Cargar más',
      loadingMore: 'Cargando más...',
      verifiedSources: 'Fuentes verificadas',
    },
    nav: {
      home: 'Inicio',
      impact: 'Impacto',
      health: 'Salud',
      portions: 'Porciones',
      donation: 'Donar',
      animals: 'Animales',
      pulse: 'Comunidad',
      ledger: 'Historial',
      settings: 'Ajustes',
    },
    kpi: {
      foodSaved: 'Comida Salvada (Peso)',
      peopleFed: 'Personas Alimentables',
      donationsLogged: 'Donaciones Registradas',
      unitItemsSuffix: 'unidades (comidas/piezas)',
    },
    home: {
      welcomePrefix: 'Bienvenido,',
      subtitle: 'Tu resumen privado de impacto, logros personales e historial reciente.',
      privateNotice: 'Privado en tu cuenta: nadie más puede ver tus logros ni hitos.',
      milestonesHeading: 'Logros e Hitos Personales',
      recentHistoryHeading: 'Historial Personal Reciente',
      viewFullHistory: 'Ver Historial Completo',
      analyzeImpactCta: 'Analizar Impacto',
      donateFoodCta: 'Donar Comida',
      checkHealthCta: 'Revisar Salud',
      personalStatus: 'Estado Personal',
      unlockedSuffix: 'logros desbloqueados',
      unlockedBadge: 'Desbloqueado',
      emptyHistory:
        'Aún no hay registros personales. Tus futuras donaciones y análisis guardados aparecerán aquí.',
      logFirstDonation: 'Registrar Primera Donación',
      peopleReachLabel: 'personas posibles',
      tiers: {
        starter: 'Semilla Inicial',
        starterNext: 'Registra 1 comida salvada o donación para comenzar',
        sprout: 'Colaborador Brote',
        protector: 'Protector de Comida',
        steward: 'Guía Comunitario',
        guardian: 'Guardián de la Cosecha',
        maxReached: 'Nivel Máximo Alcanzado',
        ptsTo: 'pts para',
      },
      achievements: {
        firstRescue: {
          title: 'Primer Rescate',
          desc: 'Guarda tu primer análisis de impacto o donación en tu historial.',
          celebration: '¡Diste tu primer paso medible contra el desperdicio!',
          unit: 'registro',
        },
        fiveDonations: {
          title: 'Donante Constante',
          desc: 'Completa 5 donaciones de comida para vecinos o refugios.',
          celebration: 'Donaste 5 veces: ¡construyendo un gran hábito solidario!',
          unit: 'donaciones',
        },
        tenDonations: {
          title: 'Meta de 10 Donaciones',
          desc: 'Registra 10 donaciones de comida en tu historial personal.',
          celebration: '¡Donaste 10 veces! Gracias por mantener comida en las mesas.',
          unit: 'donaciones',
        },
        tenKg: {
          title: 'Club 10 kg Salvados',
          desc: 'Evita que al menos 10 kg de comida medida terminen en la basura.',
          celebration: 'Más de 10 kg salvados — ¡un gran triunfo ambiental!',
          unit: 'kg',
        },
        nourisher: {
          title: 'Nutridor Comunitario',
          desc: 'Alcanza 25 personas potencialmente alimentadas en tus registros.',
          celebration: '¡Tus registros representan más de 25 comidas aprovechadas!',
          unit: 'personas',
        },
        animalAlly: {
          title: 'Aliado de Refugios',
          desc: 'Registra una donación segura de sobras para animales locales.',
          celebration: '¡Ayudaste a cuidar animales locales con nutrición segura!',
          unit: 'donación',
        },
      },
    },
    impact: {
      title: 'Analizador de Impacto del Desperdicio',
      subtitle:
        'Explora el costo hídrico y ambiental de desperdiciar comida y decide cuándo guardarlo.',
      foodPlaceholder: 'ej. Arroz, Pan, Manzanas',
      quantityPlaceholder: 'ej. 2 kg, 500 g, 5 panes',
      autoSaveLabel: 'Guardar automáticamente en mi historial',
      autoSaveHint: 'Desactívalo para hacer pruebas hipotéticas sin alterar tus totales.',
      analyzeCta: 'Analizar Impacto',
      analyzing: 'Analizando...',
      potentialReach: 'Alcance Potencial',
      peoplePrefix: 'Podría alimentar a',
      peopleSuffix: 'personas',
      waterFootprint: 'Huella Hídrica',
      waterSuffix: 'de agua usada',
      environmentalCost: 'Costo Ambiental',
      recordedNotice: 'Guardado en tu historial personal.',
      notSavedNotice: 'Aún no agregado a tus totales guardados.',
      savedBtn: 'Guardado en Historial',
      saveBtn: 'Guardar en mi historial',
      savingBtn: 'Guardando...',
      donateThisFood: 'Donar Esta Comida',
      checkAnimalFeeding: 'Ver Alimentación Animal',
    },
    health: {
      title: 'Analizador de Salud y Seguridad',
      subtitle:
        'Analiza ingredientes, consulta alertas en vivo con Google Search y encuentra alternativas locales.',
      productName: 'Nombre del producto',
      productPlaceholder: 'ej. Papas fritas, Fideos instantáneos',
      locationLabel: 'Ubicación (alternativas locales)',
      uploadPrompt: 'Sube o toma una foto del producto (compresión automática)',
      optimizingImage: 'Optimizando imagen...',
      photoReady: 'Foto optimizada lista para enviar',
      checkCta: 'Verificar Impacto en Salud',
      checking: 'Analizando producto y datos en vivo...',
      healthScore: 'Puntuación',
      ingredientsToWatch: 'Ingredientes a vigilar',
      noHarmful: 'No se detectaron aditivos dañinos importantes.',
      localAlternatives: 'Alternativas Saludables Locales',
      healthEffects: 'Efectos en la Salud',
      liveContextTitle: 'Contexto en Vivo de Seguridad y Nutrición (Google Search)',
      shareBtn: 'Compartir en Comunidad',
      sharedStatus: 'Compartido en Comunidad.',
      statusLabels: {
        Healthy: 'Saludable',
        'Moderately Healthy': 'Moderadamente Saludable',
        Unhealthy: 'Poco Saludable',
      },
    },
    portions: {
      title: 'Calculadora Inteligente de Porciones',
      subtitle: 'Calcula calorías diarias y porciones locales equilibradas para cocinar lo justo.',
      age: 'Edad',
      weightKg: 'Peso (kg)',
      activityLevel: 'Nivel de Actividad',
      low: 'Bajo',
      moderate: 'Moderado',
      high: 'Alto',
      locationOptional: 'Ubicación (Opcional)',
      localMealsPlaceholder: 'Para comidas locales',
      calculateCta: 'Calcular Porciones',
      calculating: 'Calculando...',
      dailyCalories: 'Necesidad Calórica Diaria',
      suggestedPortions: 'Porciones Sugeridas',
      healthAdvice: 'Consejo de Salud',
    },
    donation: {
      title: 'Sistema de Donación de Alimentos',
      subtitle: 'Verifica la seguridad, encuentra bancos de alimentos cercanos y registra tu entrega.',
      foodPlaceholder: 'ej. Arroz cocido y lentejas',
      quantityPlaceholder: 'ej. 5 kg, 20 comidas',
      condition: 'Estado',
      fresh: 'Fresco',
      cooked: 'Cocido',
      packaged: 'Empaquetado',
      checkSafetyCta: 'Verificar Seguridad',
      checkingSafety: 'Verificando...',
      findFoodBanksCta: 'Buscar Bancos de Alimentos',
      searchingFoodBanks: 'Buscando...',
      nearbyTitle: 'Bancos de Alimentos y Comedores Cercanos',
      safeHeading: 'Seguro para Donación Humana',
      unsafeHeading: 'No Recomendado para Donación Humana',
      precautions: 'Precauciones de Manejo',
      requestPickup: 'Solicitar Recolección',
      pickupLogged: 'Recolección Registrada',
      shareDonation: 'Compartir Donación',
      pickupSuccessTitle: 'Recolección Registrada',
      pickupSuccessDesc: 'Tu donación se guardó en tu historial para recolección local.',
      tryAnimalFeeding: 'Ver Alimentación Animal',
    },
    animals: {
      title: 'Sugerencia para Alimentación Animal',
      subtitle: 'Comprueba qué animales pueden comer restos seguros y ubica refugios cercanos.',
      foodPrompt: '¿Qué alimento tienes?',
      foodPlaceholder: 'ej. Cáscaras de verduras',
      quantityPlaceholder: 'ej. 500 g, 1 kg',
      locationLabel: 'Ubicación (refugios)',
      suggestCta: 'Obtener Sugerencias',
      analyzing: 'Analizando...',
      findSheltersCta: 'Buscar Refugios de Animales',
      searchingShelters: 'Buscando refugios...',
      nearbyTitle: 'Refugios y Rescates Cercanos',
      notSafeTitle: 'No Seguro para Animales',
      precautionLabel: 'Precaución:',
      donateHeading: 'Donar a Refugios de Animales',
      requestPickup: 'Solicitar Recolección',
      pickupLogged: 'Recolección Registrada',
      shareDonation: 'Compartir Donación',
      pickupSuccessDesc: 'Tu donación para animales quedó registrada en tu historial.',
    },
    pulse: {
      title: 'Pulso Comunitario',
      subtitle: 'Historias reales y actualizaciones de la comunidad Food Waste Hub.',
      composerPlaceholder: 'Comparte una donación, un logro saludable o un consejo...',
      locationPlaceholder: 'Añade ciudad o barrio',
      addLocation: 'Añadir ubicación',
      hideLocation: 'Ocultar ubicación',
      postCta: 'Publicar Historia',
      posting: 'Publicando...',
      retry: 'Reintentar',
      empty: 'Aún no hay historias. Comparte la primera arriba.',
      reply: 'Responder',
      replyPlaceholder: 'Escribe una respuesta...',
      send: 'Enviar',
      searchPlaceholder: 'Buscar historias, comida o ciudad...',
      filterAll: 'Todo',
      filterCommunity: 'Comunidad',
      noFilteredMatches: 'Ninguna historia coincide con este filtro o búsqueda.',
    },
    ledger: {
      title: 'Historial Personal',
      subtitle: 'Consulta y gestiona tus análisis guardados y donaciones registradas.',
      all: 'Todo',
      impact: 'Impacto',
      donations: 'Donaciones',
      emptyTitle: 'Aún no hay registros guardados',
      emptyDesc: 'Guarda un análisis de impacto o registra una donación para verlo aquí.',
      savedImpactHeading: 'Análisis de Impacto Guardados',
      loggedDonationsHeading: 'Donaciones Registradas',
      peoplePotential: 'personas posibles',
      waterLabel: 'agua',
      humanLabel: 'Donación Humana',
      animalLabel: 'Refugio Animal',
      pickupRequested: 'Recolección solicitada',
      unitCountLabel: 'unidades',
      linkedToImpact: 'Vinculado a análisis (sin doble conteo)',
      pickupWindowLabel: 'Horario de recolección',
      pickupWindowPlaceholder: 'Ej. Hoy 16:00 – 18:00',
      shelterLabel: 'Banco / Refugio',
      shelterPlaceholder: 'Nombre opcional del refugio',
      schedulePickupCta: 'Programar',
      markCompletedCta: 'Completado',
      updatingStatus: 'Actualizando...',
      pickupStatusLabels: {
        none: 'Solo registrado',
        pending: 'Recolección pendiente',
        scheduled: 'Recolección programada',
        completed: 'Recolección completada',
      },
      searchPlaceholder: 'Buscar comida, ubicación o refugio...',
      noImpactFilter: 'Aún no hay análisis de impacto guardados.',
      noDonationFilter: 'Aún no hay donaciones registradas.',
      noSearchMatches: 'No se encontraron registros coincidentes.',
    },
    settings: {
      title: 'Ajustes',
      subtitle: 'Administra el tema, idioma, historial de donaciones y cuenta.',
      appearanceTitle: 'Apariencia',
      darkModeLabel: 'Modo Oscuro',
      darkModeDesc: 'Alterna entre tema claro formal y modo oscuro.',
      darkOn: 'Oscuro Activo',
      lightOn: 'Claro Activo',
      languageTitle: 'Idioma',
      languageDesc: 'Elige el idioma de la interfaz y de las respuestas de IA.',
      defaultLocationTitle: 'Ciudad o Zona Predeterminada',
      defaultLocationDesc: 'Completa automáticamente tu ubicación en Salud, Porciones y Donaciones.',
      defaultLocationPlaceholder: 'ej. Madrid, Bogotá, Ciudad de México',
      workflowTitle: 'Preferencias del Analizador',
      autoSaveLabel: 'Guardar análisis de impacto automáticamente',
      autoSaveDesc: 'Agrega automáticamente los resultados a tu registro personal.',
      historyTitle: 'Historial de Donaciones e Impacto',
      historyDesc: 'Consulta o elimina registros de tu historial personal.',
      donationsUnit: 'donaciones',
      savedUnit: 'salvados',
      openHistoryCta: 'Abrir Historial de Donaciones',
      accountTitle: 'Cuenta y Sesión',
      signOutCta: 'Cerrar Sesión',
      dangerTitle: 'Eliminar Cuenta',
      deleteAccountDesc: 'Elimina permanentemente tu cuenta, registros e historial de donaciones.',
      deleteAccountCta: 'Eliminar Cuenta',
      typeDeletePrompt:
        'Escribe DELETE abajo para borrar permanentemente tu cuenta y registros.',
      typeDeletePlaceholder: 'Escribe DELETE',
      permanentlyDelete: 'Eliminar Permanentemente',
      deletingAccount: 'Eliminando Cuenta...',
    },
    login: {
      heroHeadline: 'Cada comida rescatada se queda en la mesa, no en la basura.',
      heroDesc:
        'Mide la huella hídrica y ambiental, verifica productos en vivo con Google Search y conecta excedentes con refugios locales.',
      impactFeatureTitle: 'Medición de Impacto',
      impactFeatureDesc: 'Registro de kg y agua salvada',
      searchFeatureTitle: 'Búsqueda en Vivo',
      searchFeatureDesc: 'Alertas sanitarias en tiempo real',
      routingFeatureTitle: 'Rutas Locales',
      routingFeatureDesc: 'Bancos de comida y refugios',
      welcomeBack: 'Bienvenido de nuevo',
      createAccountTitle: 'Crea tu cuenta',
      resetTitle: 'Restablecer contraseña',
      signInDesc: 'Inicia sesión para usar los analizadores y guardar tu historial.',
      signUpDesc: 'Únete a la comunidad que rescata alimentos y evita el desperdicio.',
      resetDesc: 'Ingresa tu correo y te enviaremos un enlace para restablecerla.',
      signInTab: 'Iniciar Sesión',
      createAccountTab: 'Crear Cuenta',
      fullNameLabel: 'Nombre completo',
      emailLabel: 'Correo electrónico',
      passwordLabel: 'Contraseña',
      forgotPassword: '¿Olvidaste tu contraseña?',
      signInBtn: 'Entrar con Correo',
      signingIn: 'Iniciando sesión...',
      createAccountBtn: 'Crear Cuenta',
      creatingAccount: 'Creando cuenta...',
      sendResetBtn: 'Enviar Enlace',
      sendingReset: 'Enviando enlace...',
      backToSignIn: 'Volver a Iniciar Sesión',
      orContinueWith: 'o continúa con',
      continueGoogle: 'Continuar con Google',
      connectingGoogle: 'Conectando con Google...',
      errors: {
        invalidEmail: 'Ingresa un correo electrónico válido.',
        userDisabled: 'Esta cuenta fue deshabilitada. Contacta al soporte.',
        invalidCredential: 'Correo o contraseña incorrectos. Verifica tus datos.',
        emailInUse: 'Ya existe una cuenta con este correo. Intenta iniciar sesión.',
        weakPassword: 'La contraseña debe tener al menos 6 caracteres.',
        tooManyRequests: 'Demasiados intentos fallidos. Espera un momento e intenta de nuevo.',
        popupClosed: 'Se cerró la ventana de Google antes de terminar.',
        popupBlocked: 'Tu navegador bloqueó el acceso de Google. Permite ventanas emergentes.',
        operationNotAllowed: 'El acceso por correo no está habilitado. Usa Google abajo.',
        genericAuthError: 'No se pudo autenticar. Inténtalo de nuevo.',
        enterValidEmail: 'Ingresa un correo electrónico válido.',
        resetSent: 'Enlace enviado. Revisa tu bandeja de entrada.',
        nameRequired: 'Ingresa tu nombre completo para crear tu cuenta.',
      },
    },
    share: {
      healthTemplate: 'Analicé {product} en Food Waste Hub. Puntuación: {score}/100 ({status}).',
      donationTemplate:
        'Donando {quantity} de {food} ({condition}) en Food Waste Hub. Estimado para {people} personas en {location}.',
      animalTemplate:
        'Excedente ({quantity} de {food}) disponible para animales en Food Waste Hub ({location}).',
      sharedAndLogged: 'Compartido en Community Pulse y registrado en tu historial.',
      impactCommunityLabel: 'Historia comunitaria',
      mealsLabel: 'comidas',
      animalHelpLabel: 'Ayuda Animal',
    },
    errors: {
      impactFailed: 'Error al analizar el impacto. Inténtalo de nuevo.',
      saveLedgerFailed: 'No se pudo guardar en tu historial.',
      healthFailed: 'Error al analizar la salud del producto. Inténtalo de nuevo.',
      imageProcessFailed: 'No se pudo procesar la imagen seleccionada.',
      portionFailed: 'Error al calcular porciones. Inténtalo de nuevo.',
      donationSafetyFailed: 'Error al analizar la seguridad de la donación.',
      animalFailed: 'Error al sugerir alimentación animal.',
      shelterSearchFailed: 'No se pudieron buscar centros cercanos.',
      locationRequired: 'Ingresa o detecta tu ubicación primero.',
      geoUnsupported: 'Tu navegador no soporta geolocalización.',
      geoFailed: 'No se pudo detectar la ubicación. Escribe tu ciudad manualmente.',
      pulseLoadFailed: 'No se pudieron cargar las historias.',
      storyPostFailed: 'No se pudo publicar la historia.',
      storyLikeFailed: 'No se pudo actualizar el me gusta.',
      storyDeleteFailed: 'No se pudo eliminar la historia.',
      replyPostFailed: 'No se pudo enviar la respuesta.',
      replyDeleteFailed: 'No se pudo eliminar la respuesta.',
      ledgerLoadFailed: 'No se pudo cargar tu historial guardado.',
      deleteFailed: 'No se pudo eliminar el registro.',
      pickupRecordFailed: 'No se pudo registrar la recolección.',
      pickupUpdateFailed: 'No se pudo actualizar el estado de recolección.',
      accountDeleteFailed: 'No se pudo eliminar la cuenta ahora. Inténtalo de nuevo.',
      shareFailed: 'No se pudo compartir en Community Pulse.',
      portionValidation: 'Ingresa una edad válida (1–120) y peso en kg (1–400).',
    },
  },
  fr: {
    brandName: 'Food Waste Hub',
    common: {
      detect: 'Détecter',
      detecting: 'Détection...',
      location: 'Localisation',
      cityOrArea: 'Ville ou quartier',
      foodType: 'Type d’aliment',
      quantity: 'Quantité',
      cancel: 'Annuler',
      confirm: 'Confirmer',
      deleteLabel: 'Supprimer',
      deleting: 'Suppression...',
      refresh: 'Actualiser',
      loadMore: 'Charger plus',
      loadingMore: 'Chargement...',
      verifiedSources: 'Sources vérifiées',
    },
    nav: {
      home: 'Accueil',
      impact: 'Impact',
      health: 'Santé',
      portions: 'Portions',
      donation: 'Donner',
      animals: 'Animaux',
      pulse: 'Communauté',
      ledger: 'Historique',
      settings: 'Paramètres',
    },
    kpi: {
      foodSaved: 'Aliments Sauvés (Poids)',
      peopleFed: 'Personnes Nourries',
      donationsLogged: 'Dons Enregistrés',
      unitItemsSuffix: 'unités (repas/pains)',
    },
    home: {
      welcomePrefix: 'Bon retour,',
      subtitle: 'Votre bilan personnel, vos réussites privées et votre historique récent.',
      privateNotice: 'Privé sur votre compte — vous seul pouvez voir vos réussites.',
      milestonesHeading: 'Objectifs & Réussites Personnels',
      recentHistoryHeading: 'Historique Personnel Récent',
      viewFullHistory: 'Voir Tout l’Historique',
      analyzeImpactCta: 'Analyser l’Impact',
      donateFoodCta: 'Faire un Don',
      checkHealthCta: 'Vérifier un Produit',
      personalStatus: 'Statut Personnel',
      unlockedSuffix: 'objectifs débloqués',
      unlockedBadge: 'Débloqué',
      emptyHistory:
        'Aucune entrée enregistrée pour le moment. Vos futurs dons et analyses apparaîtront ici.',
      logFirstDonation: 'Enregistrer un Premier Don',
      peopleReachLabel: 'personnes nourries',
      tiers: {
        starter: 'Jeune Pousse',
        starterNext: 'Enregistrez 1 repas sauvé ou don pour commencer',
        sprout: 'Contributeur Bourgeon',
        protector: 'Protecteur des Repas',
        steward: 'Intendant Communautaire',
        guardian: 'Gardien des Récoltes',
        maxReached: 'Niveau Maximum Atteint',
        ptsTo: 'pts avant',
      },
      achievements: {
        firstRescue: {
          title: 'Premier Sauvetage',
          desc: 'Enregistrez votre première analyse ou don dans votre journal.',
          celebration: 'Vous avez fait votre premier pas mesurable anti-gaspi !',
          unit: 'entrée',
        },
        fiveDonations: {
          title: 'Donateur Régulier',
          desc: 'Réalisez 5 dons alimentaires pour des voisins ou refuges.',
          celebration: 'Vous avez donné 5 fois — une belle habitude de partage !',
          unit: 'dons',
        },
        tenDonations: {
          title: 'Cap des 10 Dons',
          desc: 'Enregistrez 10 dons alimentaires dans votre journal.',
          celebration: '10 dons enregistrés ! Merci de garder ces repas utiles.',
          unit: 'dons',
        },
        tenKg: {
          title: 'Club des 10 kg Sauvés',
          desc: 'Évitez le gaspillage d’au moins 10 kg d’aliments mesurés.',
          celebration: 'Plus de 10 kg sauvés — une belle victoire écologique !',
          unit: 'kg',
        },
        nourisher: {
          title: 'Soutien Communautaire',
          desc: 'Atteignez 25 personnes potentiellement nourries.',
          celebration: 'Vos actions représentent plus de 25 repas préservés !',
          unit: 'personnes',
        },
        animalAlly: {
          title: 'Allié des Refuges Animaux',
          desc: 'Enregistrez un don sûr de surplus pour les animaux locaux.',
          celebration: 'Vous avez aidé à nourrir les animaux locaux en toute sécurité !',
          unit: 'don',
        },
      },
    },
    impact: {
      title: 'Analyseur d’Impact du Gaspillage',
      subtitle: 'Mesurez le coût en eau et carbone du gaspillage alimentaire.',
      foodPlaceholder: 'ex. Riz, Pain, Pommes',
      quantityPlaceholder: 'ex. 2 kg, 500 g, 5 pains',
      autoSaveLabel: 'Enregistrer automatiquement dans mon historique',
      autoSaveHint: 'Désactivez pour tester des scénarios sans modifier vos totaux.',
      analyzeCta: 'Analyser l’Impact',
      analyzing: 'Analyse en cours...',
      potentialReach: 'Portée Potentielle',
      peoplePrefix: 'Pourrait nourrir',
      peopleSuffix: 'personnes',
      waterFootprint: 'Empreinte Eau',
      waterSuffix: 'd’eau utilisée',
      environmentalCost: 'Coût Environnemental',
      recordedNotice: 'Enregistré dans votre historique personnel.',
      notSavedNotice: 'Pas encore ajouté à vos totaux enregistrés.',
      savedBtn: 'Enregistré',
      saveBtn: 'Enregistrer dans mon historique',
      savingBtn: 'Enregistrement...',
      donateThisFood: 'Donner Cet Aliment',
      checkAnimalFeeding: 'Voir Alimentation Animale',
    },
    health: {
      title: 'Analyseur Santé & Sécurité',
      subtitle: 'Analysez les ingrédients, vérifiez les alertes en direct et trouvez des alternatives locales.',
      productName: 'Nom du produit',
      productPlaceholder: 'ex. Chips, Nouilles instantanées',
      locationLabel: 'Localisation (alternatives locales)',
      uploadPrompt: 'Téléverser ou prendre une photo (compression auto)',
      optimizingImage: 'Optimisation de l’image...',
      photoReady: 'Photo optimisée prête',
      checkCta: 'Vérifier l’Impact Santé',
      checking: 'Analyse en cours...',
      healthScore: 'Score Santé',
      ingredientsToWatch: 'Ingrédients à surveiller',
      noHarmful: 'Aucun additif nocif majeur signalé.',
      localAlternatives: 'Alternatives Locales Saines',
      healthEffects: 'Effets sur la Santé',
      liveContextTitle: 'Contexte Sécurité & Nutrition en Direct (Google Search)',
      shareBtn: 'Partager dans Communauté',
      sharedStatus: 'Partagé dans Communauté.',
      statusLabels: {
        Healthy: 'Sain',
        'Moderately Healthy': 'Modérément Sain',
        Unhealthy: 'Peu Sain',
      },
    },
    portions: {
      title: 'Calculateur de Portions',
      subtitle: 'Calculez vos besoins caloriques quotidiens et des portions locales équilibrées.',
      age: 'Âge',
      weightKg: 'Poids (kg)',
      activityLevel: 'Activité',
      low: 'Faible',
      moderate: 'Modérée',
      high: 'Élevée',
      locationOptional: 'Lieu (Optionnel)',
      localMealsPlaceholder: 'Pour plats locaux',
      calculateCta: 'Calculer les Portions',
      calculating: 'Calcul...',
      dailyCalories: 'Besoins Caloriques Quotidiens',
      suggestedPortions: 'Portions Suggérées',
      healthAdvice: 'Conseil Santé',
    },
    donation: {
      title: 'Système de Don Alimentaire',
      subtitle: 'Vérifiez la sécurité, trouvez des banques alimentaires proches et enregistrez votre don.',
      foodPlaceholder: 'ex. Riz cuit et lentilles',
      quantityPlaceholder: 'ex. 5 kg, 20 repas',
      condition: 'État',
      fresh: 'Frais',
      cooked: 'Cuit',
      packaged: 'Emballé',
      checkSafetyCta: 'Vérifier la Sécurité',
      checkingSafety: 'Vérification...',
      findFoodBanksCta: 'Trouver des Banques Alimentaires',
      searchingFoodBanks: 'Recherche...',
      nearbyTitle: 'Banques Alimentaires à Proximité',
      safeHeading: 'Sûr pour le Don Humain',
      unsafeHeading: 'Non Recommandé pour le Don Humain',
      precautions: 'Précautions',
      requestPickup: 'Demander une Collecte',
      pickupLogged: 'Collecte Enregistrée',
      shareDonation: 'Partager le Don',
      pickupSuccessTitle: 'Collecte Enregistrée',
      pickupSuccessDesc: 'Votre don a été enregistré dans votre historique.',
      tryAnimalFeeding: 'Vérifier pour les Animaux',
    },
    animals: {
      title: 'Conseils pour l’Alimentation Animale',
      subtitle: 'Vérifiez quels animaux peuvent manger ces restes et trouvez des refuges proches.',
      foodPrompt: 'Quel aliment avez-vous ?',
      foodPlaceholder: 'ex. Épluchures de légumes',
      quantityPlaceholder: 'ex. 500 g, 1 kg',
      locationLabel: 'Lieu (pour refuges)',
      suggestCta: 'Obtenir des Suggestions',
      analyzing: 'Analyse...',
      findSheltersCta: 'Trouver des Refuges Animaux',
      searchingShelters: 'Recherche...',
      nearbyTitle: 'Refuges Animaux à Proximité',
      notSafeTitle: 'Non Sûr pour les Animaux',
      precautionLabel: 'Précaution :',
      donateHeading: 'Donner aux Refuges Animaux',
      requestPickup: 'Demander une Collecte',
      pickupLogged: 'Collecte Enregistrée',
      shareDonation: 'Partager le Don',
      pickupSuccessDesc: 'Votre don pour animaux a été enregistré dans votre historique.',
    },
    pulse: {
      title: 'Pouls Communautaire',
      subtitle: 'Témoignages et nouvelles de la communauté Food Waste Hub.',
      composerPlaceholder: 'Partagez un don, un conseil santé ou une astuce anti-gaspi...',
      locationPlaceholder: 'Ajouter ville ou quartier',
      addLocation: 'Ajouter un lieu',
      hideLocation: 'Masquer le lieu',
      postCta: 'Publier',
      posting: 'Publication...',
      retry: 'Réessayer',
      empty: 'Aucune histoire pour le moment. Publiez la première ci-dessus.',
      reply: 'Répondre',
      replyPlaceholder: 'Écrire une réponse...',
      send: 'Envoyer',
      searchPlaceholder: 'Rechercher histoires, aliments ou ville...',
      filterAll: 'Tout',
      filterCommunity: 'Communauté',
      noFilteredMatches: 'Aucune histoire ne correspond à ce filtre.',
    },
    ledger: {
      title: 'Historique Personnel',
      subtitle: 'Consultez et gérez vos analyses enregistrées et vos dons.',
      all: 'Tout',
      impact: 'Impact',
      donations: 'Dons',
      emptyTitle: 'Aucun enregistrement sauvegardé',
      emptyDesc: 'Enregistrez une analyse ou un don pour le voir apparaître ici.',
      savedImpactHeading: 'Analyses Enregistrées',
      loggedDonationsHeading: 'Dons Enregistrés',
      peoplePotential: 'personnes possibles',
      waterLabel: 'eau',
      humanLabel: 'Don Humain',
      animalLabel: 'Refuge Animal',
      pickupRequested: 'Collecte demandée',
      unitCountLabel: 'unités',
      linkedToImpact: 'Lié à l’analyse (sans double comptage)',
      pickupWindowLabel: 'Créneau de collecte',
      pickupWindowPlaceholder: 'Ex. Aujourd’hui 16h – 18h',
      shelterLabel: 'Association / Refuge',
      shelterPlaceholder: 'Nom optionnel du refuge',
      schedulePickupCta: 'Planifier',
      markCompletedCta: 'Terminée',
      updatingStatus: 'Mise à jour...',
      pickupStatusLabels: {
        none: 'Enregistré uniquement',
        pending: 'Collecte en attente',
        scheduled: 'Collecte planifiée',
        completed: 'Collecte terminée',
      },
      searchPlaceholder: 'Rechercher aliment, lieu ou refuge...',
      noImpactFilter: 'Aucune analyse d’impact enregistrée.',
      noDonationFilter: 'Aucun don enregistré pour le moment.',
      noSearchMatches: 'Aucun enregistrement correspondant.',
    },
    settings: {
      title: 'Paramètres',
      subtitle: 'Gérez le thème, la langue, l’historique des dons et votre compte.',
      appearanceTitle: 'Apparence',
      darkModeLabel: 'Mode Sombre',
      darkModeDesc: 'Basculer entre le thème clair formel et le mode sombre.',
      darkOn: 'Sombre Activé',
      lightOn: 'Clair Activé',
      languageTitle: 'Langue',
      languageDesc: 'Choisissez la langue de l’interface et des réponses IA.',
      defaultLocationTitle: 'Ville ou Quartier par Défaut',
      defaultLocationDesc: 'Pré-remplit automatiquement votre position dans les outils.',
      defaultLocationPlaceholder: 'ex. Lyon, Montréal, Dakar',
      workflowTitle: 'Préférences d’Analyse',
      autoSaveLabel: 'Enregistrer automatiquement les analyses',
      autoSaveDesc: 'Ajoute automatiquement les estimations à votre journal.',
      historyTitle: 'Historique des Dons & Impact',
      historyDesc: 'Consultez ou supprimez des entrées de votre journal personnel.',
      donationsUnit: 'dons',
      savedUnit: 'sauvés',
      openHistoryCta: 'Ouvrir l’Historique des Dons',
      accountTitle: 'Compte & Session',
      signOutCta: 'Se Déconnecter',
      dangerTitle: 'Supprimer le Compte',
      deleteAccountDesc: 'Supprimez définitivement votre compte et tout votre historique.',
      deleteAccountCta: 'Supprimer le Compte',
      typeDeletePrompt:
        'Tapez DELETE ci-dessous pour supprimer définitivement votre compte et vos données.',
      typeDeletePlaceholder: 'Tapez DELETE',
      permanentlyDelete: 'Supprimer Définitivement',
      deletingAccount: 'Suppression...',
    },
    login: {
      heroHeadline: 'Chaque repas sauvé reste à table, pas à la décharge.',
      heroDesc:
        'Suivez l’empreinte eau et carbone, vérifiez la sécurité des produits en direct et orientez les surplus vers des refuges vérifiés.',
      impactFeatureTitle: 'Suivi d’Impact',
      impactFeatureDesc: 'Journal des kg et de l’eau sauvés',
      searchFeatureTitle: 'Recherche en Direct',
      searchFeatureDesc: 'Rappels et alertes en temps réel',
      routingFeatureTitle: 'Orientation Locale',
      routingFeatureDesc: 'Banques et refuges vérifiés',
      welcomeBack: 'Bon retour',
      createAccountTitle: 'Créer votre compte',
      resetTitle: 'Réinitialiser le mot de passe',
      signInDesc: 'Connectez-vous pour accéder aux outils et suivre vos dons.',
      signUpDesc: 'Rejoignez la communauté qui lutte contre le gaspillage.',
      resetDesc: 'Entrez votre e-mail pour recevoir un lien de réinitialisation.',
      signInTab: 'Connexion',
      createAccountTab: 'Créer un Compte',
      fullNameLabel: 'Nom complet',
      emailLabel: 'Adresse e-mail',
      passwordLabel: 'Mot de passe',
      forgotPassword: 'Mot de passe oublié ?',
      signInBtn: 'Connexion par E-mail',
      signingIn: 'Connexion...',
      createAccountBtn: 'Créer un Compte',
      creatingAccount: 'Création...',
      sendResetBtn: 'Envoyer le Lien',
      sendingReset: 'Envoi...',
      backToSignIn: 'Retour à la Connexion',
      orContinueWith: 'ou continuer avec',
      continueGoogle: 'Continuer avec Google',
      connectingGoogle: 'Connexion à Google...',
      errors: {
        invalidEmail: 'Veuillez saisir une adresse e-mail valide.',
        userDisabled: 'Ce compte a été désactivé.',
        invalidCredential: 'E-mail ou mot de passe incorrect.',
        emailInUse: 'Un compte existe déjà avec cet e-mail.',
        weakPassword: 'Le mot de passe doit contenir au moins 6 caractères.',
        tooManyRequests: 'Trop de tentatives. Veuillez patienter un instant.',
        popupClosed: 'La fenêtre Google a été fermée avant la fin.',
        popupBlocked: 'Votre navigateur a bloqué la fenêtre Google.',
        operationNotAllowed: 'La connexion par e-mail n’est pas activée. Utilisez Google ci-dessous.',
        genericAuthError: 'Authentification impossible. Veuillez réessayer.',
        enterValidEmail: 'Veuillez saisir une adresse e-mail valide.',
        resetSent: 'E-mail de réinitialisation envoyé. Vérifiez votre boîte de réception.',
        nameRequired: 'Veuillez saisir votre nom complet.',
      },
    },
    share: {
      healthTemplate: 'Vérifié {product} sur Food Waste Hub. Score santé : {score}/100 ({status}).',
      donationTemplate:
        'Don de {quantity} de {food} ({condition}) via Food Waste Hub. Estimé pour {people} personnes à {location}.',
      animalTemplate:
        'Surplus ({quantity} de {food}) disponible pour les animaux via Food Waste Hub à {location}.',
      sharedAndLogged: 'Partagé sur Community Pulse et enregistré dans votre historique.',
      impactCommunityLabel: 'Histoire communautaire',
      mealsLabel: 'repas',
      animalHelpLabel: 'Aide Animale',
    },
    errors: {
      impactFailed: 'Échec de l’analyse d’impact. Veuillez réessayer.',
      saveLedgerFailed: 'Impossible d’enregistrer dans votre journal.',
      healthFailed: 'Échec de l’analyse santé du produit.',
      imageProcessFailed: 'Impossible de traiter l’image sélectionnée.',
      portionFailed: 'Échec du calcul des portions.',
      donationSafetyFailed: 'Échec de l’analyse de sécurité du don.',
      animalFailed: 'Échec de la suggestion pour animaux.',
      shelterSearchFailed: 'Impossible de rechercher les centres à proximité.',
      locationRequired: 'Saisissez ou détectez votre position d’abord.',
      geoUnsupported: 'La géolocalisation n’est pas prise en charge par votre navigateur.',
      geoFailed: 'Position introuvable. Saisissez votre ville manuellement.',
      pulseLoadFailed: 'Impossible de charger les histoires.',
      storyPostFailed: 'Échec de la publication.',
      storyLikeFailed: 'Échec de la mise à jour du j’aime.',
      storyDeleteFailed: 'Impossible de supprimer l’histoire.',
      replyPostFailed: 'Impossible d’envoyer la réponse.',
      replyDeleteFailed: 'Impossible de supprimer la réponse.',
      ledgerLoadFailed: 'Impossible de charger votre historique.',
      deleteFailed: 'Impossible de supprimer l’entrée.',
      pickupRecordFailed: 'Impossible d’enregistrer la demande de collecte.',
      pickupUpdateFailed: 'Impossible de mettre à jour le statut de collecte.',
      accountDeleteFailed: 'Impossible de supprimer le compte pour le moment.',
      shareFailed: 'Impossible de partager sur Community Pulse.',
      portionValidation: 'Saisissez un âge valide (1–120) et un poids en kg (1–400).',
    },
  },
  ar: {
    brandName: 'Food Waste Hub',
    common: {
      detect: 'تحديد',
      detecting: 'جارٍ التحديد...',
      location: 'الموقع',
      cityOrArea: 'المدينة أو المنطقة',
      foodType: 'نوع الطعام',
      quantity: 'الكمية',
      cancel: 'إلغاء',
      confirm: 'تأكيد',
      deleteLabel: 'حذف',
      deleting: 'جارٍ الحذف...',
      refresh: 'تحديث',
      loadMore: 'تحميل المزيد',
      loadingMore: 'جارٍ تحميل المزيد...',
      verifiedSources: 'مصادر موثوقة',
    },
    nav: {
      home: 'الرئيسية',
      impact: 'الأثر',
      health: 'الصحة',
      portions: 'الحصص',
      donation: 'تبرع',
      animals: 'الحيوانات',
      pulse: 'المجتمع',
      ledger: 'السجل',
      settings: 'الإعدادات',
    },
    kpi: {
      foodSaved: 'الطعام المحفوظ (الوزن)',
      peopleFed: 'المستفيدون المحتملون',
      donationsLogged: 'التبرعات المسجلة',
      unitItemsSuffix: 'وحدات (وجبات/أرغفة)',
    },
    home: {
      welcomePrefix: 'مرحباً بعودتك،',
      subtitle: 'ملخص أثرك الشخصي وإنجازاتك الخاصة وسجل تبرعاتك الأخير.',
      privateNotice: 'خاص بحسابك فقط — لا يمكن للآخرين رؤية إنجازاتك.',
      milestonesHeading: 'الإنجازات والأهداف الشخصية',
      recentHistoryHeading: 'السجل الشخصي الأخير',
      viewFullHistory: 'عرض السجل الكامل',
      analyzeImpactCta: 'تحليل الأثر',
      donateFoodCta: 'التبرع بالطعام',
      checkHealthCta: 'فحص سلامة المنتج',
      personalStatus: 'الحالة الشخصية',
      unlockedSuffix: 'إنجازات مفتوحة',
      unlockedBadge: 'مفتوح',
      emptyHistory: 'لا توجد سجلات شخصية محفوظة بعد. ستظهر تبرعاتك وتحليلاتك هنا.',
      logFirstDonation: 'سجّل أول تبرع',
      peopleReachLabel: 'شخصاً محتملاً',
      tiers: {
        starter: 'البداية الخضراء',
        starterNext: 'سجّل وجبة محفوظة أو تبرعاً واحداً للبدء',
        sprout: 'مساهم ناشئ',
        protector: 'حامي الوجبات',
        steward: 'راعي المجتمع',
        guardian: 'حارس الحصاد',
        maxReached: 'تم الوصول لأعلى مستوى',
        ptsTo: 'نقطة للوصول إلى',
      },
      achievements: {
        firstRescue: {
          title: 'أول إنقاذ للطعام',
          desc: 'احفظ أول تحليل أثر أو تبرع بالطعام في سجلك.',
          celebration: 'لقد خطوت أول خطوة عملية ضد هدر الطعام!',
          unit: 'سجل',
        },
        fiveDonations: {
          title: 'معطاء مستمر',
          desc: 'أكمل 5 تبرعات غذائية للجيران أو الملاجئ.',
          celebration: 'تبرعت 5 مرات — بناء عادة رائعة للعطاء!',
          unit: 'تبرعات',
        },
        tenDonations: {
          title: 'إنجاز 10 تبرعات',
          desc: 'سجّل 10 تبرعات غذائية في سجلك الشخصي.',
          celebration: 'تبرعت 10 مرات! شكراً للحفاظ على النعمة.',
          unit: 'تبرعات',
        },
        tenKg: {
          title: 'نادي حفظ 10 كجم',
          desc: 'أنقذ ما لا يقل عن 10 كجم من الطعام الموزون.',
          celebration: 'أكثر من 10 كجم تم إنقاذها — إنجاز بيئي مميز!',
          unit: 'كجم',
        },
        nourisher: {
          title: 'مغذي المجتمع',
          desc: 'وصل إلى 25 مستفيداً محتملاً عبر سجلاتك المحفوظة.',
          celebration: 'تمثل سجلاتك أكثر من 25 وجبة محفوظة للمحتاجين!',
          unit: 'شخص',
        },
        animalAlly: {
          title: 'حليف ملاجئ الحيوانات',
          desc: 'سجّل تبرعاً آمناً بفائض الطعام للحيوانات المحلية.',
          celebration: 'ساعدت في رعاية الحيوانات المحلية بتغذية آمنة!',
          unit: 'تبرع',
        },
      },
    },
    impact: {
      title: 'محلل أثر هدر الطعام',
      subtitle: 'تعرّف على تكلفة المياه والبيئة للطعام المهدر واختر وقت حفظه في سجلك.',
      foodPlaceholder: 'مثل: أرز، خبز، تفاح',
      quantityPlaceholder: 'مثل: 2 kg، 500 g، 5 أرغفة',
      autoSaveLabel: 'الحفظ تلقائياً في سجل الأثر الخاص بي',
      autoSaveHint: 'اتركه مغلقاً لإجراء اختبارات دون تغيير إجمالياتك المحفوظة.',
      analyzeCta: 'تحليل الأثر',
      analyzing: 'جارٍ التحليل...',
      potentialReach: 'الوصول المحتمل',
      peoplePrefix: 'يكفي لإطعام',
      peopleSuffix: 'شخصاً',
      waterFootprint: 'البصمة المائية',
      waterSuffix: 'من المياه المستهلكة',
      environmentalCost: 'التكلفة البيئية',
      recordedNotice: 'تم التسجيل في سجل الأثر الخاص بك.',
      notSavedNotice: 'لم تتم إضافته بعد إلى إجمالياتك المحفوظة.',
      savedBtn: 'محفوظ في السجل',
      saveBtn: 'حفظ في سجل الأثر',
      savingBtn: 'جارٍ الحفظ...',
      donateThisFood: 'تبرع بهذا الطعام',
      checkAnimalFeeding: 'فحص إطعام الحيوانات',
    },
    health: {
      title: 'محلل صحة وسلامة المنتجات',
      subtitle: 'حلّل المكونات وتحقق من تنبيهات السلامة عبر بحث Google واعثر على بدائل محلية.',
      productName: 'اسم المنتج',
      productPlaceholder: 'مثل: رقائق البطاطس، نودلز سريعة',
      locationLabel: 'الموقع (للبدائل المحلية)',
      uploadPrompt: 'ارفع أو التقط صورة للمنتج (ضغط تلقائي)',
      optimizingImage: 'جارٍ تحسين الصورة...',
      photoReady: 'الصورة جاهزة للرفع',
      checkCta: 'فحص الأثر الصحي',
      checking: 'جارٍ تحليل المنتج والبيانات الحية...',
      healthScore: 'النتيجة الصحية',
      ingredientsToWatch: 'مكونات يجب الانتباه لها',
      noHarmful: 'لم يتم رصد إضافات ضارة رئيسية.',
      localAlternatives: 'بدائل محلية صحية',
      healthEffects: 'التأثيرات الصحية',
      liveContextTitle: 'سياق السلامة والتغذية المباشر (بحث Google)',
      shareBtn: 'مشاركة في نبض المجتمع',
      sharedStatus: 'تمت المشاركة في نبض المجتمع.',
      statusLabels: {
        Healthy: 'صحي',
        'Moderately Healthy': 'صحي باعتدال',
        Unhealthy: 'غير صحي',
      },
    },
    portions: {
      title: 'حاسبة الحصص الذكية',
      subtitle: 'احسب السعرات اليومية والحصص المحلية المتوازنة لطهي ما تحتاجه فقط.',
      age: 'العمر',
      weightKg: 'الوزن (كجم)',
      activityLevel: 'مستوى النشاط',
      low: 'منخفض',
      moderate: 'متوسط',
      high: 'مرتفع',
      locationOptional: 'الموقع (اختياري)',
      localMealsPlaceholder: 'للوجبات المحلية',
      calculateCta: 'حساب الحصص',
      calculating: 'جارٍ الحساب...',
      dailyCalories: 'الاحتياج اليومي للسعرات',
      suggestedPortions: 'الحصص المقترحة',
      healthAdvice: 'نصيحة صحية',
    },
    donation: {
      title: 'نظام التبرع بفائض الطعام',
      subtitle: 'تحقق من سلامة التبرع وابحث عن بنوك الطعام القريبة وسجل طلب الاستلام.',
      foodPlaceholder: 'مثل: أرز مطبوخ وعدس',
      quantityPlaceholder: 'مثل: 5 kg، 20 وجبة',
      condition: 'الحالة',
      fresh: 'طازج',
      cooked: 'مطبوخ',
      packaged: 'معلّب',
      checkSafetyCta: 'فحص سلامة التبرع',
      checkingSafety: 'جارٍ الفحص...',
      findFoodBanksCta: 'البحث عن بنوك طعام قريبة',
      searchingFoodBanks: 'جارٍ البحث...',
      nearbyTitle: 'بنوك الطعام والمطابخ القريبة',
      safeHeading: 'آمن للتبرع البشري',
      unsafeHeading: 'غير موصى به للتبرع البشري',
      precautions: 'احتياطات السلامة',
      requestPickup: 'طلب استلام',
      pickupLogged: 'تم تسجيل الاستلام',
      shareDonation: 'مشاركة التبرع',
      pickupSuccessTitle: 'تم تسجيل الاستلام',
      pickupSuccessDesc: 'تم حفظ تبرعك في سجلك للاستلام المحلي.',
      tryAnimalFeeding: 'افحص إطعام الحيوانات بدلاً منه',
    },
    animals: {
      title: 'اقتراحات إطعام الحيوانات',
      subtitle: 'تحقق من الحيوانات التي يمكنها تناول الطعام بأمان وابحث عن ملاجئ قريبة.',
      foodPrompt: 'ما الطعام المتوفر لديك؟',
      foodPlaceholder: 'مثل: قشور الخضروات',
      quantityPlaceholder: 'مثل: 500 g، 1 kg',
      locationLabel: 'الموقع (للملاجئ)',
      suggestCta: 'الحصول على اقتراحات',
      analyzing: 'جارٍ التحليل...',
      findSheltersCta: 'البحث عن ملاجئ حيوانات قريبة',
      searchingShelters: 'جارٍ البحث...',
      nearbyTitle: 'ملاجئ الحيوانات القريبة',
      notSafeTitle: 'غير آمن للحيوانات',
      precautionLabel: 'تنبيه:',
      donateHeading: 'التبرع لمؤسسات الحيوانات',
      requestPickup: 'طلب استلام',
      pickupLogged: 'تم تسجيل الاستلام',
      shareDonation: 'مشاركة التبرع',
      pickupSuccessDesc: 'تم تسجيل تبرع إطعام الحيوانات في سجلك.',
    },
    pulse: {
      title: 'نبض المجتمع',
      subtitle: 'قصص وتحديثات حقيقية عبر مجتمع Food Waste Hub.',
      composerPlaceholder: 'شارك تبرعاً أو نصيحة صحية أو فكرة لتقليل الهدر...',
      locationPlaceholder: 'أضف المدينة أو الحي',
      addLocation: 'إضافة موقع',
      hideLocation: 'إخفاء الموقع',
      postCta: 'نشر القصة',
      posting: 'جارٍ النشر...',
      retry: 'إعادة المحاولة',
      empty: 'لا توجد قصص بعد. شارك أول تحديث أعلاه.',
      reply: 'رد',
      replyPlaceholder: 'اكتب رداً...',
      send: 'إرسال',
      searchPlaceholder: 'ابحث في القصص أو الطعام أو المدينة...',
      filterAll: 'الكل',
      filterCommunity: 'المجتمع',
      noFilteredMatches: 'لا توجد قصص مطابقة لهذا البحث أو الفلتر.',
    },
    ledger: {
      title: 'السجل الشخصي',
      subtitle: 'استعرض وأدر سجلات الأثر والتبرعات المحفوظة لديك.',
      all: 'الكل',
      impact: 'الأثر',
      donations: 'التبرعات',
      emptyTitle: 'لا توجد سجلات محفوظة بعد',
      emptyDesc: 'احفظ تحليلاً أو سجل تبرعاً بالطعام لعرضه هنا.',
      savedImpactHeading: 'سجلات الأثر المحفوظة',
      loggedDonationsHeading: 'التبرعات المسجلة',
      peoplePotential: 'أشخاص محتملون',
      waterLabel: 'مياه',
      humanLabel: 'تبرع بشري',
      animalLabel: 'ملجأ حيوانات',
      pickupRequested: 'تم طلب الاستلام',
      unitCountLabel: 'عدد الوحدات',
      linkedToImpact: 'مرتبط بسجل الأثر (دون احتساب مزدوج)',
      pickupWindowLabel: 'فترة الاستلام',
      pickupWindowPlaceholder: 'مثال: اليوم 4:00 – 6:00 مساءً',
      shelterLabel: 'الملجأ / الجهة',
      shelterPlaceholder: 'اسم بنك الطعام أو الملجأ (اختياري)',
      schedulePickupCta: 'تحديد الموعد',
      markCompletedCta: 'تم الاستلام',
      updatingStatus: 'جارٍ التحديث...',
      pickupStatusLabels: {
        none: 'مسجل فقط',
        pending: 'بانتظار الاستلام',
        scheduled: 'تمت الجدولة',
        completed: 'مكتمل',
      },
      searchPlaceholder: 'ابحث عن الطعام أو الموقع أو الملجأ...',
      noImpactFilter: 'لا توجد تحليلات أثر محفوظة بعد.',
      noDonationFilter: 'لا توجد تبرعات مسجلة بعد.',
      noSearchMatches: 'لم يتم العثور على سجلات مطابقة.',
    },
    settings: {
      title: 'الإعدادات',
      subtitle: 'إدارة المظهر واللغة وسجل التبرعات وخيارات الحساب.',
      appearanceTitle: 'المظهر',
      darkModeLabel: 'الوضع الداكن',
      darkModeDesc: 'التبديل بين المظهر الفاتح الرسمي والمظهر الداكن.',
      darkOn: 'الداكن مفعّل',
      lightOn: 'الفاتح مفعّل',
      languageTitle: 'اللغة',
      languageDesc: 'اختر لغة العرض ولغة ردود الذكاء الاصطناعي.',
      defaultLocationTitle: 'المدينة أو المنطقة الافتراضية',
      defaultLocationDesc: 'يُعبّئ موقعك تلقائياً في تبويبات الصحة والحصص والتبرع.',
      defaultLocationPlaceholder: 'مثل: الرياض، القاهرة، عمّان',
      workflowTitle: 'تفضيلات المحلل',
      autoSaveLabel: 'حفظ نتائج تحليل الأثر تلقائياً',
      autoSaveDesc: 'إضافة التقديرات تلقائياً إلى سجلك الشخصي.',
      historyTitle: 'سجل التبرعات والأثر',
      historyDesc: 'مراجعة أو حذف السجلات من حسابك الشخصي.',
      donationsUnit: 'تبرعات',
      savedUnit: 'محفوظ',
      openHistoryCta: 'فتح سجل التبرعات',
      accountTitle: 'الحساب والجلسة',
      signOutCta: 'تسجيل الخروج',
      dangerTitle: 'حذف الحساب',
      deleteAccountDesc: 'حذف حسابك وسجلات الأثر والتبرعات الخاصة بك نهائياً.',
      deleteAccountCta: 'حذف الحساب',
      typeDeletePrompt: 'اكتب DELETE أدناه لمسح حسابك وسجلاتك الشخصية نهائياً.',
      typeDeletePlaceholder: 'اكتب DELETE',
      permanentlyDelete: 'حذف نهائي',
      deletingAccount: 'جارٍ حذف الحساب...',
    },
    login: {
      heroHeadline: 'كل وجبة منقذة تبقى على المائدة، لا في النفايات.',
      heroDesc:
        'تتبّع البصمة المائية والبيئية للطعام المحفوظ، وتحقق من سلامة المنتجات عبر البحث المباشر، ووجّه الفائض إلى الملاجئ المحلية.',
      impactFeatureTitle: 'تتبع الأثر',
      impactFeatureDesc: 'سجل الكيلوغرامات والمياه',
      searchFeatureTitle: 'بحث مباشر',
      searchFeatureDesc: 'فحص السلامة والتنبيهات فوراً',
      routingFeatureTitle: 'توجيه محلي',
      routingFeatureDesc: 'بنوك طعام وملاجئ موثوقة',
      welcomeBack: 'مرحباً بعودتك',
      createAccountTitle: 'إنشاء حسابك',
      resetTitle: 'إعادة تعيين كلمة المرور',
      signInDesc: 'سجّل الدخول للوصول إلى المحللات وتتبع الطعام المحفوظ.',
      signUpDesc: 'انضم إلى المجتمع الذي يحفظ فائض الطعام ويقلل الهدر.',
      resetDesc: 'أدخل بريدك الإلكتروني وسنرسل رابط إعادة التعيين.',
      signInTab: 'تسجيل الدخول',
      createAccountTab: 'إنشاء حساب',
      fullNameLabel: 'الاسم الكامل',
      emailLabel: 'البريد الإلكتروني',
      passwordLabel: 'كلمة المرور',
      forgotPassword: 'نسيت كلمة المرور؟',
      signInBtn: 'الدخول بالبريد الإلكتروني',
      signingIn: 'جارٍ تسجيل الدخول...',
      createAccountBtn: 'إنشاء حساب',
      creatingAccount: 'جارٍ إنشاء الحساب...',
      sendResetBtn: 'إرسال رابط التعيين',
      sendingReset: 'جارٍ الإرسال...',
      backToSignIn: 'العودة لتسجيل الدخول',
      orContinueWith: 'أو المتابعة باستخدام',
      continueGoogle: 'المتابعة عبر Google',
      connectingGoogle: 'جارٍ الاتصال بـ Google...',
      errors: {
        invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
        userDisabled: 'تم تعطيل هذا الحساب.',
        invalidCredential: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
        emailInUse: 'يوجد حساب بهذا البريد الإلكتروني بالفعل.',
        weakPassword: 'يجب أن تكون كلمة المرور 6 أحرف على الأقل.',
        tooManyRequests: 'محاولات كثيرة جداً. يرجى الانتظار قليلاً.',
        popupClosed: 'تم إغلاق نافذة Google قبل إتمام الدخول.',
        popupBlocked: 'حظر المتصفح نافذة Google. يرجى السماح بالنوافذ المنبثقة.',
        operationNotAllowed: 'تسجيل الدخول بالبريد غير مفعّل. استخدم Google أدناه.',
        genericAuthError: 'تعذر تسجيل الدخول. يرجى المحاولة مرة أخرى.',
        enterValidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
        resetSent: 'تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك.',
        nameRequired: 'يرجى إدخال اسمك الكامل لإنشاء الحساب.',
      },
    },
    share: {
      healthTemplate: 'فحصت {product} عبر Food Waste Hub. التقييم الصحي: {score}/100 ({status}).',
      donationTemplate:
        'تبرع بـ {quantity} من {food} ({condition}) عبر Food Waste Hub — يكفي نحو {people} شخصاً في {location}.',
      animalTemplate:
        'فائض طعام ({quantity} من {food}) متاح لإطعام الحيوانات عبر Food Waste Hub في {location}.',
      sharedAndLogged: 'تمت المشاركة في نبض المجتمع وحفظ التبرع في سجلك.',
      impactCommunityLabel: 'قصة مجتمعية',
      mealsLabel: 'وجبات',
      animalHelpLabel: 'رعاية الحيوان',
    },
    errors: {
      impactFailed: 'فشل تحليل الأثر البيئي. يرجى المحاولة مجدداً.',
      saveLedgerFailed: 'تعذر حفظ السجل في حسابك.',
      healthFailed: 'فشل فحص صحة المنتج. يرجى المحاولة مجدداً.',
      imageProcessFailed: 'تعذرت معالجة الصورة المحددة.',
      portionFailed: 'فشل حساب الحصص. يرجى المحاولة مجدداً.',
      donationSafetyFailed: 'فشل فحص سلامة التبرع. يرجى المحاولة مجدداً.',
      animalFailed: 'فشل اقتراح إطعام الحيوانات. يرجى المحاولة مجدداً.',
      shelterSearchFailed: 'تعذر البحث عن المراكز القريبة.',
      locationRequired: 'أدخل موقعك أو حدده أولاً للبحث عن المراكز القريبة.',
      geoUnsupported: 'متصفحك لا يدعم تحديد الموقع الجغرافي.',
      geoFailed: 'تعذر تحديد الموقع. يرجى كتابة اسم مدينتك يدوياً.',
      pulseLoadFailed: 'تعذر تحميل القصص المجتمعية.',
      storyPostFailed: 'فشل نشر القصة.',
      storyLikeFailed: 'تعذر تحديث الإعجاب.',
      storyDeleteFailed: 'تعذر حذف القصة.',
      replyPostFailed: 'فشل إرسال الرد.',
      replyDeleteFailed: 'تعذر حذف الرد.',
      ledgerLoadFailed: 'تعذر تحميل سجلك المحفوظ.',
      deleteFailed: 'تعذر حذف السجل.',
      pickupRecordFailed: 'تعذر تسجيل طلب الاستلام.',
      pickupUpdateFailed: 'تعذر تحديث حالة الاستلام.',
      accountDeleteFailed: 'تعذر حذف الحساب حالياً. يرجى المحاولة مجدداً.',
      shareFailed: 'تعذرت المشاركة في نبض المجتمع.',
      portionValidation: 'أدخل عمراً صحيحاً (1–120) ووزناً بالكيلوغرام (1–400).',
    },
  },
};

export function getTranslations(code: LanguageCode): AppStrings {
  return DICTIONARY[code] ?? DICTIONARY.en;
}

export function formatShareTemplate(
  template: string,
  values: Record<string, string | number>
): string {
  return Object.entries(values).reduce(
    (acc, [key, val]) => acc.replaceAll(`{${key}}`, String(val)),
    template
  );
}
