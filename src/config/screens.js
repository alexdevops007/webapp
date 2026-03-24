export const screens = [
  // Public 4
  { key: 'public-home', path: '/', title: 'Accueil plateforme', section: 'public', subtitle: 'Collecter, prouver, sécuriser, relancer.' },
  { key: 'public-login', path: '/connexion', title: 'Connexion', section: 'public' },
  { key: 'public-forgot', path: '/mot-de-passe-oublie', title: 'Réinitialisation mot de passe', section: 'public' },
  { key: 'public-verify', path: '/verifier-recu', title: 'Vérification publique reçu / QR', section: 'public' },

  // Backoffice 16
  { key: 'bo-dashboard', path: '/backoffice/dashboard', title: 'Dashboard', section: 'backoffice' },
  { key: 'bo-orgs', path: '/backoffice/organisations', title: 'Organisations / agences', section: 'backoffice' },
  { key: 'bo-org-settings', path: '/backoffice/parametres-organisation', title: 'Paramètres organisation', section: 'backoffice' },
  { key: 'bo-users', path: '/backoffice/utilisateurs', title: 'Utilisateurs', section: 'backoffice' },
  { key: 'bo-user-edit', path: '/backoffice/utilisateurs/edition', title: 'Créer / modifier un utilisateur', section: 'backoffice' },
  { key: 'bo-roles', path: '/backoffice/roles-permissions', title: 'Rôles & permissions', section: 'backoffice' },
  { key: 'bo-customers', path: '/backoffice/clients', title: 'Clients / débiteurs', section: 'backoffice' },
  { key: 'bo-customer-detail', path: '/backoffice/clients/detail', title: 'Détail client', section: 'backoffice' },
  { key: 'bo-obligations', path: '/backoffice/obligations', title: 'Obligations de paiement', section: 'backoffice' },
  { key: 'bo-obligation-create', path: '/backoffice/obligations/creation', title: 'Créer une obligation', section: 'backoffice' },
  { key: 'bo-obligation-detail', path: '/backoffice/obligations/detail', title: 'Détail obligation', section: 'backoffice' },
  { key: 'bo-installments', path: '/backoffice/echeancier', title: 'Échéancier / tranches', section: 'backoffice' },
  { key: 'bo-transactions', path: '/backoffice/transactions', title: 'Transactions / paiements', section: 'backoffice' },
  { key: 'bo-transaction-detail', path: '/backoffice/transactions/detail', title: 'Détail transaction', section: 'backoffice' },
  { key: 'bo-receipts', path: '/backoffice/recus-preuves', title: 'Reçus & preuves', section: 'backoffice' },
  { key: 'bo-reco', path: '/backoffice/rapprochement-audit', title: 'Rapprochement / audit / exports', section: 'backoffice' },

  // Client PWA 7
  { key: 'pwa-login', path: '/client/connexion', title: 'Connexion client (téléphone/code)', section: 'client' },
  { key: 'pwa-obligations', path: '/client/obligations', title: 'Mes obligations', section: 'client' },
  { key: 'pwa-obligation-detail', path: '/client/obligations/detail', title: 'Détail obligation', section: 'client' },
  { key: 'pwa-pay', path: '/client/payer', title: 'Payer / choisir le canal', section: 'client' },
  { key: 'pwa-contributors', path: '/client/contributeurs', title: 'Contributeurs / partage', section: 'client' },
  { key: 'pwa-history', path: '/client/historique', title: 'Historique paiements & reçus', section: 'client' },
  { key: 'pwa-profile', path: '/client/profil', title: 'Profil / notifications / aide', section: 'client' },

  // Agent 8
  { key: 'agent-login', path: '/agent/connexion', title: 'Connexion agent', section: 'agent' },
  { key: 'agent-binding', path: '/agent/binding-appareil', title: 'Binding appareil / sécurité', section: 'agent' },
  { key: 'agent-home', path: '/agent/accueil', title: 'Accueil agent / sync', section: 'agent' },
  { key: 'agent-search', path: '/agent/recherche', title: 'Recherche dossier / référence', section: 'agent' },
  { key: 'agent-case-detail', path: '/agent/dossier', title: 'Détail dossier', section: 'agent' },
  { key: 'agent-cashin', path: '/agent/encaissement', title: 'Encaissement', section: 'agent' },
  { key: 'agent-receipt', path: '/agent/recu', title: 'Reçu / partage / impression', section: 'agent' },
  { key: 'agent-offline', path: '/agent/offline-sync', title: 'Offline / sync / clôture', section: 'agent' },

  // Platform admin 4
  { key: 'admin-dashboard', path: '/admin/dashboard', title: 'Super admin dashboard', section: 'admin' },
  { key: 'admin-tenants', path: '/admin/tenants', title: 'Tenants / abonnements / plans', section: 'admin' },
  { key: 'admin-health', path: '/admin/sante-systeme', title: 'Santé système / jobs / webhooks', section: 'admin' },
  { key: 'admin-support', path: '/admin/support-incidents', title: 'Support / incidents / observabilité', section: 'admin' },
];

export const sectionLabels = {
  public: 'Espace public',
  backoffice: 'Back-office métier',
  client: 'Portail client PWA',
  agent: 'App agent terrain',
  admin: 'Admin plateforme',
};
