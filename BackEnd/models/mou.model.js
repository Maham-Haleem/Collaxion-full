import mongoose from "mongoose";

const mouSchema = new mongoose.Schema(
  {
    // Frontend fields
    title: { type: String, required: true },
    university: { type: String, required: true },
    department: { type: String, required: true },
    type: { type: String, required: true },
    duration: { type: String, required: true },
    description: { type: String },
    objectives: [{ type: String }],
    terms: [{ type: String }],
    contactPerson: { type: String, required: true },
    contactEmail: { type: String, required: true },
    contactPhone: { type: String, required: true },
    status: { type: String, default: "Draft" },
    category: { type: String, default: "draft" },
    
    // Required fields from current schema
    companyName: { type: String, required: true },
    address: { type: String, required: true },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
    
    // Additional useful fields
    industryPartner: { type: String },
    industryLogo: { type: String },
    universityLogo: { type: String },
    
    // Signature fields
    industrySignatureImage: { type: String },
    industrySignatoryName: { type: String },
    industrySignedDate: { type: String },
    industrySignatureStatus: { type: String, default: "pending" },
    universitySignatureImage: { type: String },
    universitySignatoryName: { type: String },
    universitySignedDate: { type: String },
    universitySignatureStatus: { type: String, default: "pending" },
    
    // MoU identification
    mouNumber: { 
      type: String, 
      default: function() {
        const year = new Date().getFullYear();
        const randomNum = Math.floor(100 + Math.random() * 900);
        return `MOU-${year}-${randomNum}`;
      }
    },
    
    // Review dates
    nextReview: { type: String },
    lastRenewed: { type: String },
    
    // Additional fields for better management
    industrySignatory: { type: String },
    universitySignatory: { type: String },
    createdBy: { type: String },
    updatedBy: { type: String },
    isActive: { type: Boolean, default: true },
    notes: { type: String },
    
    // Timestamps
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
  },
  { 
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Virtual for days until expiry
mouSchema.virtual('daysUntilExpiry').get(function() {
  if (!this.endDate) return null;
  const endDate = new Date(this.endDate);
  const today = new Date();
  const diffTime = endDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Virtual for status based on expiry
mouSchema.virtual('calculatedStatus').get(function() {
  const days = this.daysUntilExpiry;
  
  if (this.status === 'Draft') return 'Draft';
  if (this.status === 'Expired') return 'Expired';
  
  if (days <= 0) return 'Expired';
  if (days <= 30) return 'Expiring Soon';
  if (days <= 60) return 'Active (Expiring)';
  
  return 'Active';
});

// Virtual for category based on status and expiry
mouSchema.virtual('calculatedCategory').get(function() {
  const status = this.calculatedStatus;
  
  if (status === 'Draft') return 'draft';
  if (status === 'Expired') return 'expired';
  if (status === 'Expiring Soon') return 'expiring';
  if (status === 'Active (Expiring)') return 'active';
  if (status === 'Active') return 'active';
  
  return this.category || 'draft';
});

// Pre-save middleware to update calculated fields
mouSchema.pre('save', function(next) {
  // Update category based on calculated category
  this.category = this.calculatedCategory;
  
  // Update status if expired
  if (this.calculatedStatus === 'Expired') {
    this.status = 'Expired';
  }
  
  // Set updatedAt timestamp
  this.updatedAt = new Date();
  
  next();
});

// Indexes for better query performance
mouSchema.index({ status: 1 });
mouSchema.index({ category: 1 });
mouSchema.index({ endDate: 1 });
mouSchema.index({ university: 1 });
mouSchema.index({ companyName: 1 });
mouSchema.index({ mouNumber: 1 }, { unique: true });

const MoU = mongoose.model("MoU", mouSchema);

export default MoU;