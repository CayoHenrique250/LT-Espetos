const fs = require('node:fs');
const path = require('node:path');
const { initializeApp, cert } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');

async function main() {
  const email = process.argv[2]?.trim();
  if (!email) {
    throw new Error(
      'Informe o e-mail cadastrado no Firebase Authentication. Ex.: npm run set-staff -- gerente@seudominio.com'
    );
  }

  const credentialsPath = path.resolve(process.cwd(), 'serviceAccountKey.json');
  if (!fs.existsSync(credentialsPath)) {
    throw new Error(
      'Arquivo serviceAccountKey.json não encontrado na raiz do projeto. Baixe a chave privada em Firebase Console > Configurações do projeto > Contas de serviço e salve esse arquivo na raiz. Não envie nem publique essa chave.'
    );
  }

  let serviceAccount;
  try {
    serviceAccount = JSON.parse(fs.readFileSync(credentialsPath, 'utf8'));
  } catch {
    throw new Error(
      'Não foi possível ler serviceAccountKey.json. Confira se o arquivo é o JSON original baixado do Firebase.'
    );
  }

  if (!serviceAccount.project_id || !serviceAccount.client_email || !serviceAccount.private_key) {
    throw new Error(
      'O serviceAccountKey.json não parece ser uma chave válida de conta de serviço do Firebase.'
    );
  }

  let app;
  try {
    app = initializeApp({
      credential: cert(serviceAccount),
      projectId: serviceAccount.project_id,
    });

    const auth = getAuth(app);
    const user = await auth.getUserByEmail(email);
    const existingClaims = user.customClaims || {};

    await auth.setCustomUserClaims(user.uid, {
      ...existingClaims,
      staff: true,
    });

    console.log(`Permissão staff: true atribuída com sucesso a ${user.email}.`);
    console.log(`UID: ${user.uid}`);
    console.log(`Projeto Firebase: ${serviceAccount.project_id}`);
    console.log('Agora saia da aplicação LT Espetos e entre novamente com essa conta.');
  } catch (error) {
    if (error.code === 'auth/user-not-found') {
      throw new Error(
        `Não existe uma conta com o e-mail ${email} no Authentication do projeto ${serviceAccount.project_id}. Crie a conta nesse projeto e tente novamente.`
      );
    }
    throw error;
  } finally {
    if (app) {
      await app.delete();
    }
  }
}

main().catch((error) => {
  console.error(`Não foi possível atribuir a permissão: ${error.message}`);
  process.exitCode = 1;
});
