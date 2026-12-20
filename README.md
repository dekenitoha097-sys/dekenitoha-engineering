## Portfolio

### Configurer les statistiques et le contenu du CV

1. Crée une base MySQL dont le nom correspond à `DATABASE_NAME`.
2. Exécute `analytics-mysql.sql` dans cette base pour les statistiques.
3. Exécute `cv-content-mysql.sql` dans cette base pour l’éditeur du CV.
4. Copie `.env.example` vers `.env.local`, puis renseigne les identifiants de la base et choisis un mot de passe privé pour `SPECIAL_ADMIN_PASSWORD`.
5. Redémarre le serveur Next.js pour charger les variables.
6. Pour le site déployé sur Vercel, ajoute ces variables dans les paramètres d'environnement du projet, puis redéploie.

Ne partage pas `.env.local` et ne l'ajoute pas à Git.
