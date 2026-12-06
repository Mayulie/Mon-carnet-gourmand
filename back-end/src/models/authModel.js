import pool from "../config/db.js";

const COLONNES_PUBLIQUES = 'id, nom, prenom, pseudo, email'

export const inscription = async (nom, prenom, pseudo, email, mot_de_passe_hash) => {
    const query = `
    INSERT INTO utilisateur (nom, prenom, pseudo, email, mot_de_passe_hash)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING ${COLONNES_PUBLIQUES}
`;
    const values = [nom, prenom, pseudo, email, mot_de_passe_hash];
    const result = await pool.query(query,values);

    return result.rows[0]
}

export const connexionParEmail = async (email) => {

        const query = ` 
        SELECT ${COLONNES_PUBLIQUES}, mot_de_passe_hash
        FROM utilisateur 
        WHERE email = $1
        `;

        const values = [email];
        const result = await pool.query(query, values); 

        return result.rows[0] ?? null; 
    }

export const pseudoUnique = async (pseudo) => {
            
            const query = `
            SELECT id
            FROM utilisateur
            WHERE pseudo = $1
            `;

            const values = [pseudo];
            const result = await pool.query(query, values);
            
            return result.rows.length === 0; 
        };

export const trouverParId = async (id) => {
            const query = `
            SELECT ${COLONNES_PUBLIQUES}
            FROM utilisateur
            WHERE id = $1
            `;

            const values = [id];
            const result = await pool.query(query, values);

            return result.rows[0] ?? null;

};
