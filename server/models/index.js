const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

// User Model
const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  subscription_tier: {
    type: DataTypes.ENUM('free', 'paid'),
    defaultValue: 'free'
  },
  videos_uploaded: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  trial_used: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
});

// Video Model
const Video = sequelize.define('Video', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: User, key: 'id' }
  },
  filename: {
    type: DataTypes.STRING,
    allowNull: false
  },
  file_path: {
    type: DataTypes.STRING
  },
  status: {
    type: DataTypes.ENUM('pending', 'processing', 'completed', 'error'),
    defaultValue: 'pending'
  },
  duration: DataTypes.FLOAT,
  uploaded_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
});

// Violation Model
const Violation = sequelize.define('Violation', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  video_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: Video, key: 'id' }
  },
  amendment: {
    type: DataTypes.STRING,
    allowNull: false
  },
  violation_type: DataTypes.STRING,
  timestamp_start: DataTypes.FLOAT,
  timestamp_end: DataTypes.FLOAT,
  confidence: DataTypes.FLOAT,
  description: DataTypes.TEXT,
  remedy_suggestion: DataTypes.TEXT,
  reviewed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
});

// Payment Model
const Payment = sequelize.define('Payment', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: User, key: 'id' }
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  currency: {
    type: DataTypes.STRING,
    defaultValue: 'USD'
  },
  payment_method: DataTypes.STRING,
  transaction_id: DataTypes.STRING,
  status: {
    type: DataTypes.ENUM('pending', 'completed', 'failed'),
    defaultValue: 'pending'
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
});

// Associations
User.hasMany(Video, { foreignKey: 'user_id' });
Video.belongsTo(User, { foreignKey: 'user_id' });

Video.hasMany(Violation, { foreignKey: 'video_id' });
Violation.belongsTo(Video, { foreignKey: 'video_id' });

User.hasMany(Payment, { foreignKey: 'user_id' });
Payment.belongsTo(User, { foreignKey: 'user_id' });

module.exports = {
  sequelize,
  User,
  Video,
  Violation,
  Payment
};
