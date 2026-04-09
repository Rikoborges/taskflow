const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

// REGISTER - Criar nova conta
exports.register = async (req, res) => {
  try {
    console.log("Dados recebidos:", req.body); // DEBUG
    const { email, password } = req.body;
    
    console.log("Email:", email, "Password:", password); // DEBUG
    
    // Hash do password
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Password hasheado"); // DEBUG
    
    // Criar usuário
    const user = await User.create({
      email,
      password: hashedPassword
    });
    
    console.log("Usuário criado:", user); // DEBUG
    res.status(201).json(user);
  } catch (error) {
    console.error("ERRO NO REGISTER:", error); // DEBUG
    res.status(500).json({ error: error.message });
  }
};

// LOGIN - Fazer login e retornar JWT
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Buscar usuário
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Utilisateur non trouvé" });
    }
    
    // Verificar password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ message: "Mot de passe incorrect" });
    }
    
    // Criar JWT
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );
    
    res.json({ token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};