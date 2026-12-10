/**
 * ============================================================================
 * CONFIGURATION DU PORTFOLIO — Cyprien Cavoli
 * ============================================================================
 * Modifiez ce fichier pour mettre à jour facilement :
 *   1. Le chemin de votre CV PDF (par défaut : ./assets/cv/cv-cyprien-cavoli.pdf)
 *   2. Votre clé API Web3Forms (ou votre ID Formspree) pour le formulaire de contact
 *
 * Tant que `accessKey` reste égal à 'YOUR_ACCESS_KEY', le formulaire bascule
 * automatiquement et proprement sur un envoi pré-rempli via `mailto:`.
 */

export const SITE_CONFIG = {
  owner: 'Cyprien Cavoli',
  email: 'cyprien.cavoli@gmail.com',

  links: {
    linkedin: 'https://www.linkedin.com/in/cyprien-cavoli/',
    linkedinDisplay: 'linkedin.com/in/cyprien-cavoli',
    github: 'https://github.com/cypriencav',
    githubDisplay: 'github.com/cypriencav',
  },

  cv: {
    /**
     * Déposez votre fichier PDF à jour ici :
     *   assets/cv/cv-cyprien-cavoli.pdf
     */
    path: './assets/cv/cv-cyprien-cavoli.pdf',
    downloadFilename: 'CV-Cyprien-Cavoli.pdf',
  },

  contactForm: {
    /**
     * Fournisseur sans backend supporté :
     *   - 'web3forms' : https://web3forms.com/ (gratuit, clé UUID à coller ci-dessous)
     *   - 'formspree' : https://formspree.io/ (coller votre ID de formulaire, ex. 'xabcde12')
     */
    provider: 'web3forms',

    /**
     * Remplacez 'YOUR_ACCESS_KEY' par votre clé Web3Forms (ou votre ID Formspree
     * si provider === 'formspree').
     */
    accessKey: 'YOUR_ACCESS_KEY',
  },
};
