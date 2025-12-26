 <!-- SCRIPT DU PANIER -->
  
        // ==================== GESTION COMPLÈTE DU PANIER ====================
        
        // 1. CLASSE PRINCIPALE
        class Panier {
            constructor() {
                this.items = this.chargerPanier();
                this.mettreAJourBadge();
            }

            // Charger depuis localStorage
            chargerPanier() {
                const panier = localStorage.getItem('panier');
                return panier ? JSON.parse(panier) : [];
            }

            // Sauvegarder dans localStorage
            sauvegarderPanier() {
                localStorage.setItem('panier', JSON.stringify(this.items));
                this.mettreAJourBadge();
            }

            // Ajouter un produit
            ajouterProduit(produit) {
                const produitExistant = this.items.find(item => item.id === produit.id);
                
                if (produitExistant) {
                    produitExistant.quantite += produit.quantite || 1;
                } else {
                    produit.quantite = produit.quantite || 1;
                    this.items.push(produit);
                }
                
                this.sauvegarderPanier();
                this.afficherNotification(produit.nom);
            }

            // Supprimer un produit
            supprimerProduit(id) {
                this.items = this.items.filter(item => item.id !== id);
                this.sauvegarderPanier();
            }

            // Modifier quantité
            modifierQuantite(id, nouvelleQuantite) {
                const produit = this.items.find(item => item.id === id);
                if (produit) {
                    if (nouvelleQuantite <= 0) {
                        this.supprimerProduit(id);
                    } else {
                        produit.quantite = nouvelleQuantite;
                        this.sauvegarderPanier();
                    }
                }
            }

            // Calculer total
            calculerTotal() {
                return this.items.reduce((total, item) => {
                    return total + (item.prix * item.quantite);
                }, 0);
            }

            // Mettre à jour badge
            mettreAJourBadge() {
                const badges = document.querySelectorAll('.badge');
                badges.forEach(badge => {
                    const totalItems = this.items.reduce((sum, item) => sum + item.quantite, 0);
                    badge.textContent = totalItems;
                });
            }

            // Notification
            afficherNotification(nomProduit) {
                // Supprimer notifications existantes
                const notifsExistantes = document.querySelectorAll('.notification-panier');
                notifsExistantes.forEach(notif => notif.remove());

                // Créer notification
                const notification = document.createElement('div');
                notification.className = 'notification-panier';
                notification.innerHTML = `
                    <span>✓ ${nomProduit} ajouté au panier</span>
                    <a href="pann.html">Voir le panier</a>
                `;
                
                notification.style.cssText = `
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: #4CAF50;
                    color: white;
                    padding: 12px 18px;
                    border-radius: 6px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    z-index: 9999;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    animation: slideIn 0.3s ease;
                    font-size: 14px;
                `;
                
                const link = notification.querySelector('a');
                link.style.cssText = `
                    color: white;
                    text-decoration: underline;
                    font-weight: bold;
                    background: rgba(255,255,255,0.2);
                    padding: 4px 8px;
                    border-radius: 3px;
                    margin-left: 5px;
                `;
                
                document.body.appendChild(notification);
                
                setTimeout(() => {
                    notification.style.animation = 'slideOut 0.3s ease';
                    setTimeout(() => notification.remove(), 300);
                }, 3000);
            }
            
            // VIDER COMPLÈTEMENT LE PANIER
            viderCompletement() {
                this.items = [];
                this.sauvegarderPanier();
                return true;
            }
        }

        // 2. CRÉER L'INSTANCE GLOBALE
        const panier = new Panier();

        // 3. FONCTION POUR AFFICHER LE PANIER
        function afficherPanierComplet() {
            const panierContent = document.getElementById('panier-content');
            if (!panierContent) {
                console.error("ERREUR: Élément #panier-content introuvable !");
                return;
            }
            
            const items = panier.items;
            console.log("Produits à afficher:", items);
            
            // PANIER VIDE
            if (items.length === 0) {
                panierContent.innerHTML = `
                    <div class="panier-vide">
                        <p>Votre panier est vide</p>
                        <a href="index.html" class="btn-continuer">Continuer vos achats</a>
                    </div>
                `;
                return;
            }
            
            // PANIER AVEC PRODUITS
            let html = `
                <div class="panier-container">
                    <div class="liste-produits">
            `;
            
            items.forEach(item => {
                const totalItem = item.prix * item.quantite;
                html += `
                    <div class="item-panier" data-id="${item.id}">
                        <img src="${item.image || 'image/default.jpg'}" alt="${item.nom}" 
                             onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9IiNmMmYyZjIiPjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIi8+PHRleHQgeD0iNTAiIHk9IjUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSI0Ij5Qcm9kdWl0PC90ZXh0Pjwvc3ZnPg=='">
                        <div class="info-produit">
                            <h3>${item.nom}</h3>
                            <p class="prix">${item.prix} DT</p>
                            <div class="quantite-controls">
                                <button class="btn-quantite moins" data-id="${item.id}">-</button>
                                <span class="quantite">${item.quantite}</span>
                                <button class="btn-quantite plus" data-id="${item.id}">+</button>
                            </div>
                            <button class="supprimer" data-id="${item.id}">Supprimer</button>
                        </div>
                        <div class="total-item">${totalItem} DT</div>
                    </div>
                `;
            });
            
            const sousTotal = panier.calculerTotal();
            const livraison = 7;
            const totalFinal = sousTotal + livraison;
            
            html += `
                    </div>
                    
                    <div class="resume-panier">
                        <h3>Résumé de la commande</h3>
                        <div class="ligne-total">
                            <span>Sous-total</span>
                            <span>${sousTotal} DT</span>
                        </div>
                        <div class="ligne-total">
                            <span>Livraison</span>
                            <span>${livraison} DT</span>
                        </div>
                        <div class="ligne-total total-final">
                            <span>Total</span>
                            <span>${totalFinal} DT</span>
                        </div>
                        
                        <!-- BOUTON VIDER LA CORBEILLE -->
                        <button class="btn-vider-corbeille" id="btn-vider-corbeille">
                            🗑️ Vider la corbeille
                        </button>
                        
                        <button class="btn-commander" id="btn-commander">Passer la commande</button>
                        <p style="margin-top: 15px; font-size: 12px; color: #666; text-align: center;">
                            Paiement sécurisé • Livraison sous 2-3 jours
                        </p>
                    </div>
                </div>
            `;
            
            panierContent.innerHTML = html;
            
            // AJOUTER LES ÉVÉNEMENTS
            document.querySelectorAll('.btn-quantite.moins').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = this.getAttribute('data-id');
                    const itemElement = this.closest('.item-panier');
                    const quantiteElement = itemElement.querySelector('.quantite');
                    let quantite = parseInt(quantiteElement.textContent);
                    
                    if (quantite > 1) {
                        panier.modifierQuantite(id, quantite - 1);
                        afficherPanierComplet();
                    }
                });
            });
            
            document.querySelectorAll('.btn-quantite.plus').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = this.getAttribute('data-id');
                    const itemElement = this.closest('.item-panier');
                    const quantiteElement = itemElement.querySelector('.quantite');
                    let quantite = parseInt(quantiteElement.textContent);
                    
                    panier.modifierQuantite(id, quantite + 1);
                    afficherPanierComplet();
                });
            });
            
            document.querySelectorAll('.supprimer').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = this.getAttribute('data-id');
                    if (confirm('Voulez-vous vraiment supprimer ce produit du panier ?')) {
                        panier.supprimerProduit(id);
                        afficherPanierComplet();
                    }
                });
            });
            
            // GÉRER LE BOUTON "VIDER LA CORBEILLE"
            const btnVider = document.getElementById('btn-vider-corbeille');
            if (btnVider) {
                btnVider.addEventListener('click', function() {
                    if (panier.items.length === 0) {
                        alert('Le panier est déjà vide !');
                        return;
                    }
                    
                    if (confirm('Voulez-vous vraiment vider tout votre panier ?\nCette action est irréversible.')) {
                        panier.viderCompletement();
                        alert('✅ Panier vidé avec succès !');
                        afficherPanierComplet();
                    }
                });
            }
            
            document.getElementById('btn-commander')?.addEventListener('click', function() {
                if (panier.items.length === 0) {
                    alert('Votre panier est vide !');
                    return;
                }
                alert('Commande passée avec succès ! Total : ' + totalFinal + ' DT');
                panier.items = [];
                panier.sauvegarderPanier();
                afficherPanierComplet();
            });
        }

        // 4. FONCTION POUR AJOUTER DEPUIS D'AUTRES PAGES
        function ajouterAuPanier(id, nom, prix, image = '') {
            const produit = {
                id: id,
                nom: nom,
                prix: parseFloat(prix),
                image: image
            };
            panier.ajouterProduit(produit);
            
            // Animation du bouton
            if (event && event.target) {
                const bouton = event.target;
                const texteOriginal = bouton.innerHTML;
                bouton.innerHTML = '✓ Ajouté !';
                bouton.style.backgroundColor = '#4CAF50';
                bouton.style.color = 'white';
                
                setTimeout(() => {
                    bouton.innerHTML = texteOriginal;
                    bouton.style.backgroundColor = '';
                    bouton.style.color = '';
                }, 2000);
            }
        }

        // 5. INITIALISATION
        document.addEventListener('DOMContentLoaded', function() {
            console.log("Page panier chargée - Initialisation...");
            
            // Afficher le panier si on est sur pann.html
            if (window.location.href.includes('pann.html')) {
                afficherPanierComplet();
            }
            
            // Mettre à jour le badge
            panier.mettreAJourBadge();
        });

        // 6. EXPOSER LES FONCTIONS POUR LES AUTRES PAGES
        window.ajouterAuPanier = ajouterAuPanier;
        window.panier = panier;
        window.afficherPanierComplet = afficherPanierComplet;

        // 7. ANIMATIONS CSS POUR NOTIFICATIONS
        const styleAnimations = document.createElement('style');
        styleAnimations.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(styleAnimations);
   