CREATE TABLE users (
  id         VARCHAR(255) PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(150) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  role       VARCHAR(20)  NOT NULL DEFAULT 'User',
  created_at TIMESTAMP    DEFAULT NOW()
);

CREATE TABLE requests (
  id           VARCHAR(255) PRIMARY KEY,
  title        VARCHAR(100) NOT NULL,
  description  TEXT         NOT NULL,
  requested_by VARCHAR(100) NOT NULL,
  request_type VARCHAR(20)  NOT NULL CHECK (request_type IN ('Leave', 'Expense', 'General')),
  status       VARCHAR(20)  NOT NULL DEFAULT 'Pending'
                            CHECK (status IN ('Pending', 'Approved', 'Rejected')),
  user_id      VARCHAR(255) REFERENCES users(id) ON DELETE SET NULL,
  created_at   TIMESTAMP    DEFAULT NOW(),
  updated_at   TIMESTAMP    DEFAULT NOW()
);
