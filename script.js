// ==========================================
 // THE BODY: THE GAME
 // SUPABASE
 // ==========================================
const SUPABASE_URL = "https://hgxgexyqmfnfpdqrrlos.supabase.co";
const SUPABASE_KEY = "sb_publishable_mmvKddj9fs-MQmR7R24KFg_m6ON3rN0";
const SITE_URL = "https://soares230.github.io/the-body-the-game/";
const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
// ==========================================
// CONTROLE DAS TELAS
// ==========================================
function esconderTelas() {
    document.getElementById("inicio").style.display = "none";
    document.getElementById("login").style.display = "none";
    document.getElementById("cadastro").style.display = "none";
}
function abrirLogin() {
    esconderTelas();
    document.getElementById("login").style.display = "flex";
}
function abrirCadastro() {
    esconderTelas();
    document.getElementById("cadastro").style.display = "flex";
}
function voltarInicio() {
    esconderTelas();
    document.getElementById("inicio").style.display = "flex";
}
function mostrarSobre() {
    alert("THE BODY: THE GAME — Uma história. Muitos segredos.");
}
// ==========================================
// MENSAGENS
// ==========================================
function mostrarMensagemCadastro(texto, tipo) {
    const mensagem = document.getElementById("mensagemCadastro");
    mensagem.className = "mensagem";
    mensagem.textContent = texto;
    mensagem.classList.add(tipo);
}
// ==========================================
// PERFIL DO JOGADOR
// ==========================================
async function garantirPerfil(usuario) {
    const nome =
        usuario.user_metadata?.nome_exibicao || "Jogador";
    const { error } = await supabaseClient
        .from("jogadores")
        .upsert(
            {
                id: usuario.id,
                nome_exibicao: nome
            },
            {
                onConflict: "id"
            }
        );
    if (error) {
        console.error("Erro ao salvar perfil:", error);
        throw error;
    }
}
// ==========================================
// CADASTRO
// ==========================================
async function fazerCadastro() {
    const nome = document.getElementById("nomeCadastro").value.trim();
    const email = document.getElementById("emailCadastro").value.trim();
    const senha = document.getElementById("senhaCadastro").value;
    const confirmar = document.getElementById("confirmarSenha").value;
    if (!nome || !email || !senha || !confirmar) {
        mostrarMensagemCadastro("Preencha todos os campos.", "erro");
        return;
    }
    if (!email.includes("@") || !email.includes(".")) {
        mostrarMensagemCadastro("Digite um e-mail válido.", "erro");
        return;
    }
    if (senha.length < 8) {
        mostrarMensagemCadastro(
            "A senha precisa ter pelo menos 8 caracteres.",
            "erro"
        );
        return;
    }
    if (senha !== confirmar) {
        mostrarMensagemCadastro("As senhas não são iguais.", "erro");
        return;
    }
    mostrarMensagemCadastro("Criando sua conta...", "sucesso");
    const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: senha,
        options: {
            emailRedirectTo: SITE_URL,
            data: {
                nome_exibicao: nome
            }
        }
    });
    if (error) {
        mostrarMensagemCadastro(error.message, "erro");
        return;
    }
    if (data.session && data.user) {
        try {
            await garantirPerfil(data.user);
            mostrarMensagemCadastro(
                "Conta criada com sucesso! Você já pode entrar.",
                "sucesso"
            );
        } catch (erro) {
            mostrarMensagemCadastro(
                "Conta criada, mas houve um problema ao salvar seu perfil.",
                "erro"
            );
        }
    } else {
        mostrarMensagemCadastro(
            "Conta criada! Confira seu e-mail para confirmar o cadastro.",
            "sucesso"
        );
    }
}
// ==========================================
// LOGIN
// ==========================================
async function fazerLogin() {
    const email = document.getElementById("emailLogin").value.trim();
    const senha = document.getElementById("senhaLogin").value;
    if (!email || !senha) {
        alert("Preencha seu e-mail e sua senha.");
        return;
    }
    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: senha
    });
    if (error) {
        alert("Não foi possível entrar: " + error.message);
        return;
    }
    try {
        await garantirPerfil(data.user);
        alert("Login realizado com sucesso! Bem-vindo ao THE BODY.");
        voltarInicio();
    } catch (erro) {
        alert("Você entrou, mas houve um problema ao carregar seu perfil.");
    }
}
// ==========================================
// MOSTRAR E ESCONDER SENHA
// ==========================================
function alternarSenha(id, botao) {
    const campo = document.getElementById(id);
    if (campo.type === "password") {
        campo.type = "text";
        botao.textContent = "🙈";
    } else {
        campo.type = "password";
        botao.textContent = "👁️";
    }
}
// ==========================================
// TESTE DE CONEXÃO
// ==========================================
console.log("Supabase carregado:", !!supabaseClient);
