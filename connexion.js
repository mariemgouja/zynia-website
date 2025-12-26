// ============================================
// CONNEXION.JS - Zynia Admin Authentication
// ============================================

// 1. TOGGLE MOT DE PASSE (afficher/masquer)
document.querySelectorAll(".toggle-password").forEach(btn => {
    btn.addEventListener("click", () => {
        const input = btn.parentElement.querySelector("input");
        if (input.type === "password") {
            input.type = "text";
            btn.innerHTML = `<i class="fas fa-eye-slash"></i>`;
        } else {
            input.type = "password";
            btn.innerHTML = `<i class="fas fa-eye"></i>`;
        }
    });
});

// 2. CHANGER ENTRE FORMULAIRES (Connexion <-> Inscription)
document.querySelectorAll(".switch-form").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = link.dataset.target;

        // Cacher tous les formulaires
        document.getElementById("login-form").classList.remove("active");
        document.getElementById("register-form").classList.remove("active");

        // Afficher le formulaire cible
        if (target === "login") {
            document.getElementById("login-form").classList.add("active");
        } else {
            document.getElementById("register-form").classList.add("active");
        }
    });
});

// 3. VALIDATION ADMINISTRATEUR
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Empêche l'envoi du formulaire

    // Récupérer les valeurs des champs
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Identifiants administrateur FIXES
    const adminEmail = "admin@gmail.com";
    const adminPassword = "1230045600";

    // Vérification des identifiants
    if (email === adminEmail && password === adminPassword) {
        // ✅ CONNEXION RÉUSSIE (Admin)
        showMessage("✅ Connexion réussie ! Redirection en cours...", "success");
        
        // Stocker l'état de connexion dans localStorage
        localStorage.setItem("adminLoggedIn", "true");
        localStorage.setItem("adminEmail", email);
        
        // Redirection vers la page INDEX après 1.5 secondes
        setTimeout(() => {
            window.location.href = "admin/admin.html"; // Changez cette ligne !
        }, 1500);
    } else {
        // ❌ IDENTIFIANTS INCORRECTS
        showMessage("❌ Email ou mot de passe incorrect. Accès réservé à l'administrateur.", "error");
        
        // Effacer le champ mot de passe
        document.getElementById("password").value = "";
        
        // Animation d'erreur sur les champs
        const emailField = document.getElementById("email");
        const passwordField = document.getElementById("password");
        
        emailField.classList.add("shake");
        passwordField.classList.add("shake");
        
        setTimeout(() => {
            emailField.classList.remove("shake");
            passwordField.classList.remove("shake");
        }, 500);
    }
});

// 4. DÉSACTIVER L'INSCRIPTION (formulaire register)
document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Empêche l'envoi
    
    // Message d'information
    showMessage("🔐 L'inscription est désactivée. Seul l'administrateur peut accéder à cette plateforme.", "error");
    
    // Revenir au formulaire de connexion
    document.getElementById("register-form").classList.remove("active");
    document.getElementById("login-form").classList.add("active");
});

// 5. EMPÊCHER LE CLIC SUR "S'INSCRIRE"
document.querySelectorAll('.switch-form[data-target="register"]').forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault(); // Empêche le changement de formulaire
        showMessage("🔒 L'inscription est réservée à l'administrateur. Utilisez les identifiants admin.", "error");
    });
});

// 6. FONCTION POUR AFFICHER LES MESSAGES
function showMessage(text, type) {
    // Vérifier s'il y a déjà un message
    let messageDiv = document.querySelector(".message");
    
    if (!messageDiv) {
        // Créer le div message s'il n'existe pas
        messageDiv = document.createElement("div");
        messageDiv.className = "message";
        
        // Insérer après le header du formulaire actif
        const formHeader = document.querySelector(".form-header");
        if (formHeader) {
            formHeader.parentNode.insertBefore(messageDiv, formHeader.nextSibling);
        }
    }
    
    // Mettre à jour le texte et le style
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.opacity = "1";
    
    // Cacher le message après 5 secondes
    setTimeout(() => {
        messageDiv.style.opacity = "0";
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 300);
    }, 5000);
}

// 7. VÉRIFIER SI L'ADMIN EST DÉJÀ CONNECTÉ
function checkAdminLogin() {
    const isLoggedIn = localStorage.getItem("adminLoggedIn");
    const adminEmail = localStorage.getItem("adminEmail");
    
    // Si déjà connecté en tant qu'admin, on peut faire un truc spécial
    if (isLoggedIn === "true" && adminEmail === "admin@gmail.com") {
        console.log("✅ Admin déjà connecté");
        // Vous pouvez changer l'apparence de la navbar par exemple
        const connexionLink = document.querySelector('.connexion');
        if (connexionLink) {
            connexionLink.innerHTML = '<i class="fas fa-user-shield"></i> Admin';
            connexionLink.style.color = "#8a3b42";
            connexionLink.style.fontWeight = "bold";
        }
    }
}

// 8. EXÉCUTER LA VÉRIFICATION AU CHARGEMENT DE LA PAGE
window.addEventListener("DOMContentLoaded", checkAdminLogin);

// 9. BOUTONS SOCIAL MEDIA (désactivés)
document.querySelectorAll(".btn-social").forEach(btn => {
    btn.addEventListener("click", function(e) {
        e.preventDefault();
        showMessage("⚠ Cette fonctionnalité est temporairement désactivée.", "error");
    });
});

// 10. MOT DE PASSE OUBLIÉ (désactivé)
document.querySelector(".forgot-link")?.addEventListener("click", function(e) {
    e.preventDefault();
    showMessage("📧 Contactez l'administrateur pour récupérer votre compte.", "error");
});

// 11. FOCUS AUTOMATIQUE SUR EMAIL
window.addEventListener("load", function() {
    const emailField = document.getElementById("email");
    if (emailField) {
        setTimeout(() => {
            emailField.focus();
        }, 300);
    }
});

// 12. BOUTON DÉCONNEXION (à ajouter dans votre navbar si besoin)
function addLogoutButton() {
    const isLoggedIn = localStorage.getItem("adminLoggedIn");
    
    if (isLoggedIn === "true") {
        // Créer un bouton déconnexion
        const logoutBtn = document.createElement("button");
        logoutBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i> Déconnexion';
        logoutBtn.className = "logout-btn";
        logoutBtn.style.marginLeft = "10px";
        logoutBtn.style.padding = "5px 10px";
        logoutBtn.style.background = "#8a3b42";
        logoutBtn.style.color = "white";
        logoutBtn.style.border = "none";
        logoutBtn.style.borderRadius = "5px";
        logoutBtn.style.cursor = "pointer";
        
        logoutBtn.addEventListener("click", function() {
            localStorage.removeItem("adminLoggedIn");
            localStorage.removeItem("adminEmail");
            window.location.reload();
        });
        
        // Ajouter à la navbar
        const rightSide = document.querySelector('.right-side');
        if (rightSide) {
            rightSide.appendChild(logoutBtn);
        }
    }
}

// 13. AJOUTER LE BOUTON DÉCONNEXION SI CONNECTÉ
window.addEventListener("DOMContentLoaded", addLogoutButton);