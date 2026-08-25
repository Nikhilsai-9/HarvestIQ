export interface StateData {
  state: string;
  districts: string[];
  defaultCrop: string;
}

export const INDIA_STATES_DATA: StateData[] = [
  {
    state: "Andhra Pradesh",
    districts: ["Anantapur", "Chittoor", "East Godavari", "Guntur", "Krishna", "Kurnool", "Prakasam", "Srikakulam", "Visakhapatnam", "Vizianagaram", "West Godavari", "YSR Kadapa"],
    defaultCrop: "rice"
  },
  {
    state: "Arunachal Pradesh",
    districts: ["Changlang", "East Kameng", "East Siang", "Lohit", "Papum Pare", "Tawang", "Tirap", "West Kameng", "West Siang"],
    defaultCrop: "rice"
  },
  {
    state: "Assam",
    districts: ["Baksa", "Barpeta", "Cachar", "Darrang", "Dhubri", "Dibrugarh", "Goalpara", "Golaghat", "Jorhat", "Kamrup", "Karbi Anglong", "Karimganj", "Lakhimpur", "Nagaon", "Nalbari", "Sivasagar", "Sonitpur", "Tinsukia"],
    defaultCrop: "rice"
  },
  {
    state: "Bihar",
    districts: ["Araria", "Aurangabad", "Banka", "Begusarai", "Bhagalpur", "Bhojpur", "Buxar", "Darbhanga", "Gaya", "Gopalganj", "Katihar", "Madhubani", "Muzaffarpur", "Nalanda", "Nawada", "Patna", "Purnia", "Rohtas", "Samastipur", "Saran", "Vaishali"],
    defaultCrop: "wheat"
  },
  {
    state: "Chhattisgarh",
    districts: ["Bastar", "Bilaspur", "Dantewada", "Dhamtari", "Durg", "Janjgir-Champa", "Korba", "Mahasamund", "Raigarh", "Raipur", "Rajnandgaon", "Surguja"],
    defaultCrop: "rice"
  },
  {
    state: "Goa",
    districts: ["North Goa", "South Goa"],
    defaultCrop: "rice"
  },
  {
    state: "Gujarat",
    districts: ["Ahmedabad", "Amreli", "Anand", "Banaskantha", "Bharuch", "Bhavnagar", "Gandhinagar", "Jamnagar", "Junagadh", "Kutch", "Mehsana", "Navsari", "Patan", "Rajkot", "Sabarkantha", "Surat", "Surendranagar", "Vadodara", "Valsad"],
    defaultCrop: "cotton"
  },
  {
    state: "Haryana",
    districts: ["Ambala", "Bhiwani", "Faridabad", "Fatehabad", "Gurugram", "Hisar", "Jhajjar", "Jind", "Kaithal", "Karnal", "Kurukshetra", "Panipat", "Rewari", "Rohtak", "Sirsa", "Sonipat", "Yamunanagar"],
    defaultCrop: "wheat"
  },
  {
    state: "Himachal Pradesh",
    districts: ["Bilaspur", "Chamba", "Hamirpur", "Kangra", "Kinnaur", "Kullu", "Mandi", "Shimla", "Sirmaur", "Solan", "Una"],
    defaultCrop: "maize"
  },
  {
    state: "Jharkhand",
    districts: ["Bokaro", "Deoghar", "Dhanbad", "Dumka", "East Singhbhum", "Hazaribagh", "Ranchi", "West Singhbhum"],
    defaultCrop: "rice"
  },
  {
    state: "Karnataka",
    districts: ["Bagalkot", "Ballari", "Belagavi", "Bengaluru Rural", "Bengaluru Urban", "Bidar", "Chamarajanagar", "Chikkamagaluru", "Chitradurga", "Dakshina Kannada", "Davanagere", "Dharwad", "Hassan", "Haveri", "Kalaburagi", "Kolar", "Mandya", "Mysuru", "Raichur", "Shivamogga", "Tumakuru", "Udupi", "Vijayapura"],
    defaultCrop: "maize"
  },
  {
    state: "Kerala",
    districts: ["Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod", "Kollam", "Kottayam", "Kozhikode", "Malappuram", "Palakkad", "Pathanamthitta", "Thiruvananthapuram", "Thrissur", "Wayanad"],
    defaultCrop: "rice"
  },
  {
    state: "Madhya Pradesh",
    districts: ["Bhopal", "Chhindwara", "Dewas", "Dhar", "Gwalior", "Hoshangabad", "Indore", "Jabalpur", "Khandwa", "Khargone", "Mandsaur", "Morena", "Neemuch", "Ratlam", "Rewa", "Sagar", "Satna", "Sehore", "Ujjain", "Vidisha"],
    defaultCrop: "wheat"
  },
  {
    state: "Maharashtra",
    districts: ["Ahmednagar", "Akola", "Amravati", "Aurangabad", "Beed", "Bhandara", "Buldhana", "Chandrapur", "Dhule", "Jalgaon", "Jalna", "Kolhapur", "Latur", "Nagpur", "Nanded", "Nashik", "Osmanabad", "Parbhani", "Pune", "Sangli", "Satara", "Solapur", "Wardha", "Yavatmal"],
    defaultCrop: "cotton"
  },
  {
    state: "Odisha",
    districts: ["Balasore", "Bargarh", "Bhadrak", "Bolangir", "Cuttack", "Ganjam", "Kalahandi", "Kendrapara", "Khordha", "Koraput", "Mayurbhanj", "Puri", "Sambalpur", "Sundargarh"],
    defaultCrop: "rice"
  },
  {
    state: "Punjab",
    districts: ["Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib", "Fazilka", "Ferozepur", "Gurdaspur", "Hoshiarpur", "Jalandhar", "Kapurthala", "Ludhiana", "Mansa", "Moga", "Muktsar", "Pathankot", "Patiala", "Rupnagar", "Sangrur", "SAS Nagar (Mohali)", "SBS Nagar", "Tarn Taran"],
    defaultCrop: "wheat"
  },
  {
    state: "Rajasthan",
    districts: ["Ajmer", "Alwar", "Banswara", "Baran", "Barmer", "Bharatpur", "Bhilwara", "Bikaner", "Chittorgarh", "Churu", "Ganganagar", "Hanumangarh", "Jaipur", "Jaisalmer", "Jalore", "Jhalawar", "Jhunjhunu", "Jodhpur", "Kota", "Nagaur", "Pali", "Sikar", "Tonk", "Udaipur"],
    defaultCrop: "mustard"
  },
  {
    state: "Tamil Nadu",
    districts: ["Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kanchipuram", "Kanyakumari", "Karur", "Krishnagiri", "Madurai", "Nagapattinam", "Namakkal", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem", "Sivaganga", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"],
    defaultCrop: "rice"
  },
  {
    state: "Telangana",
    districts: ["Adilabad", "Bhadradri Kothagudem", "Hyderabad", "Jagtial", "Jangaon", "Karimnagar", "Khammam", "Mahabubnagar", "Mancherial", "Medak", "Medchal", "Nalgonda", "Nizamabad", "Rangareddy", "Sangareddy", "Siddipet", "Suryapet", "Vikarabad", "Warangal"],
    defaultCrop: "cotton"
  },
  {
    state: "Uttar Pradesh",
    districts: ["Agra", "Aligarh", "Allahabad (Prayagraj)", "Ambedkar Nagar", "Amethi", "Amroha", "Auraiya", "Azamgarh", "Baghpat", "Bahraich", "Ballia", "Banda", "Barabanki", "Bareilly", "Basti", "Bijnor", "Budaun", "Bulandshahr", "Deoria", "Etah", "Etawah", "Faizabad (Ayodhya)", "Farrukhabad", "Fatehpur", "Firozabad", "Gautam Buddha Nagar", "Ghaziabad", "Gorakhpur", "Hardoi", "Hathras", "Jaunpur", "Jhansi", "Kanpur Dehat", "Kanpur Nagar", "Kheri (Lakhimpur)", "Kushinagar", "Lucknow", "Mathura", "Mau", "Meerut", "Mirzapur", "Moradabad", "Muzaffarnagar", "Pilibhit", "Pratapgarh", "Rae Bareli", "Rampur", "Saharanpur", "Shahjahanpur", "Sitapur", "Sultanpur", "Unnao", "Varanasi"],
    defaultCrop: "wheat"
  },
  {
    state: "Uttarakhand",
    districts: ["Almora", "Bageshwar", "Chamoli", "Champawat", "Dehradun", "Haridwar", "Nainital", "Pauri Garhwal", "Pithoragarh", "Rudraprayag", "Tehri Garhwal", "Udham Singh Nagar", "Uttarkashi"],
    defaultCrop: "wheat"
  },
  {
    state: "West Bengal",
    districts: ["Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur", "Darjeeling", "Hooghly", "Howrah", "Jalpaiguri", "Jhargram", "Kalimpong", "Kolkata", "Malda", "Murshidabad", "Nadia", "North 24 Parganas", "Paschim Bardhaman", "Paschim Medinipur", "Purba Bardhaman", "Purba Medinipur", "Purulia", "South 24 Parganas", "Uttar Dinajpur"],
    defaultCrop: "rice"
  },
  {
    state: "Union Territory (Delhi, J&K, Ladakh, etc.)",
    districts: ["Jammu", "Srinagar", "Anantnag", "Baramulla", "Pulwama", "Leh", "Kargil", "Delhi Central", "Delhi North", "Delhi South", "Puducherry", "Chandigarh"],
    defaultCrop: "wheat"
  }
];
