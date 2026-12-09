import jwt from 'jsonwebtoken';

const ADMIN_LOGIN = 'admin';
const ADMIN_PASSWORD_PLAIN = 'freewayadmin123';

export const login = async (req, res) => {
  const { username, password } = req.body;

  if (username !== ADMIN_LOGIN || password !== ADMIN_PASSWORD_PLAIN) {
    return res.status(401).json({ message: 'Невірний логін або пароль' });
  }

  const token = jwt.sign({ username: ADMIN_LOGIN, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token, message: 'Вхід успішний' });
};