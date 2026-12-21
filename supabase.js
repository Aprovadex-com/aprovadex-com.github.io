// Comunidade do site público, guardada no Supabase.
// Oferece ao app.js a interface window.PLATAFORMA (use("db") e use("user")), além de window.AUTH para login e envio de arquivos.
(function () {
  if (window.PLATAFORMA) return;
  const C = window.APROVADEX_SUPABASE || {};
  if (!C.url || !C.chave) { window.COMUNIDADE_EM_PREPARO = true; return; }

  const retorno = location.origin + location.pathname;
  const params = new URLSearchParams(location.search);
  const volta = params.has("code");
  const recuperar = params.has("recuperar");
  const LIB = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js";
  let sb = null, sessao = null, admin = false, meuNome = "";
  const ouvintes = new Set();
  const avisa = () => ouvintes.forEach(f => f());
  setInterval(avisa, 20000);

  let iniP = null;
  function iniciar() {
    return iniP ||= new Promise((ok, falha) => {
      const s = document.createElement("script");
      s.src = LIB; s.onload = () => ok(); s.onerror = () => falha(new Error("lib"));
      document.head.appendChild(s);
    }).then(async () => {
      sb = window.supabase.createClient(C.url, C.chave, { auth: { persistSession: true, flowType: "pkce", detectSessionInUrl: false } });
      if (volta || params.has("error")) {
        history.replaceState(null, "", retorno + "#perfil");
        const { error } = volta ? await sb.auth.exchangeCodeForSession(params.get("code")) : {error:true};
        if (error) window.AUTH.aviso = "Não foi possível confirmar o acesso. Tente novamente no navegador onde iniciou o pedido.";
        else window.AUTH.redefinir = recuperar;
      }
      const { data } = await sb.auth.getSession();
      sessao = data.session;
      if (sessao) {
        const uid = sessao.user.id;
        const [a, p] = await Promise.all([
          sb.from("admins").select("user_id").eq("user_id", uid).maybeSingle(),
          sb.from("perfis").select("nome").eq("id", uid).maybeSingle()
        ]);
        admin = !!a.data; meuNome = p.data?.nome || "";
      }
    });
  }

  const erro = e => {
    const x = new Error(e?.message || "erro");
    x.code = /row-level|permission|jwt|not authorized|violates/i.test(e?.message || "") ? "invalid_argument" : "unavailable";
    return x;
  };

  function consulta(tab, ord, dir, lim) {
    return {
      orderBy: (f, d) => consulta(tab, f, d, lim),
      limit: n => consulta(tab, ord, dir, n),
      onSnapshot(next, fail) {
        let vivo = true, ja = false;
        const ler = async () => {
          try {
            let q = sb.from(tab).select("*");
            if (ord) q = q.order(ord, { ascending: dir !== "desc" });
            if (lim) q = q.limit(lim);
            const { data, error } = await q;
            if (error) throw error;
            ja = true;
            if (vivo) next({ docs: data.map(r => { const { id, ...v } = r; return { id: String(id), exists: true, data: () => v }; }), metadata: { fromCache: false } });
          } catch (e) {
            if (vivo && !ja && fail) { vivo = false; ouvintes.delete(ler); fail(erro(e)); }
          }
        };
        ouvintes.add(ler); ler();
        return () => { vivo = false; ouvintes.delete(ler); };
      },
      async add(d) {
        const { data, error } = await sb.from(tab).insert(d).select().single();
        if (error) throw erro(error);
        avisa();
        return { id: data.id };
      },
      doc: id => documento(tab + "/" + id)
    };
  }

  function documento(caminho) {
    if (caminho.startsWith("data/users/")) {
      return {
        async get() {
          const { data, error } = await sb.from("progresso").select("dados").eq("user_id", sessao.user.id).maybeSingle();
          if (error) throw erro(error);
          return { exists: !!data, data: () => data?.dados };
        },
        async set(d) {
          const { error } = await sb.from("progresso").upsert({ user_id: sessao.user.id, dados: d });
          if (error) throw erro(error);
        }
      };
    }
    const [tab, id] = caminho.split("/");
    return {
      async delete() {
        if (tab === "posts") {
          const { data } = await sb.from("posts").select("arquivo").eq("id", id).maybeSingle();
          if (data?.arquivo?.path) await sb.storage.from("arquivos").remove([data.arquivo.path]);
        }
        const { error } = await sb.from(tab).delete().eq("id", id);
        if (error) throw erro(error);
        avisa();
      }
    };
  }

  const db = { collection: t => consulta(t), doc: documento };
  const user = {
    id: async () => sessao?.user.id || null,
    isOwner: async () => admin,
    can: async () => !!sessao,
    profiles: async ids => {
      const { data } = await sb.from("perfis").select("id,nome").in("id", ids);
      return Object.fromEntries((data || []).map(p => [p.id, { name: p.nome }]));
    }
  };
  window.PLATAFORMA = { use: async n => { await iniciar(); return n === "db" ? db : n === "user" ? user : null; } };

  const traduz = m => /invalid login/i.test(m) ? "E-mail ou senha incorretos."
    : /already registered|already been registered/i.test(m) ? "Este e-mail já tem conta. Use o botão Entrar."
    : /password should be at least|at least 6/i.test(m) ? "A senha precisa ter pelo menos 6 caracteres."
    : /valid email|invalid email|unable to validate email/i.test(m) ? "Confira o e-mail digitado."
    : /rate limit|too many/i.test(m) ? "Muitas tentativas seguidas. Espere alguns minutos."
    : "Não foi possível concluir. Tente de novo.";

  const limpa = n => n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9._-]+/g, "-").slice(-80);

  window.AUTH = {
    pronto: iniciar,
    async lerGrupo(id){
      await iniciar();
      const p=await sb.from("posts").select("id,texto").eq("id",id).single();
      if(p.error)throw erro(p.error);
      const r=await sb.from("respostas").select("id,autor,texto,criado").eq("post",id).order("criado",{ascending:false}).limit(100);
      if(r.error)throw erro(r.error);
      const ids=[...new Set(r.data.map(x=>x.autor))];
      return {post:p.data,respostas:r.data,perfis:ids.length?await user.profiles(ids):{}};
    },
    async comentarios(questao){
      await iniciar();
      const r=await sb.from("comentarios").select("id,autor,texto,criado").eq("questao",questao).order("criado",{ascending:true}).limit(200);
      if(r.error)throw erro(r.error);
      const ids=[...new Set(r.data.map(x=>x.autor))];
      return {lista:r.data,perfis:ids.length?await user.profiles(ids):{},eu:sessao?.user.id||null,admin};
    },
    async comentar(questao,texto){
      await iniciar();
      const {error}=await sb.from("comentarios").insert({questao,texto,criado:Date.now()});
      if(error)throw erro(error);
    },
    async apagarComentario(id){
      await iniciar();
      const {error}=await sb.from("comentarios").delete().eq("id",id);
      if(error)throw erro(error);
    },
    get logado() { return !!sessao; },
    get nome() { return meuNome; },
    get email() { return sessao?.user.email || ""; },
    get sugestao() { return sessao?.user.user_metadata?.full_name || ""; },
    async google() {
      await iniciar();
      const {error}=await sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:retorno}});
      if(error) throw new Error("Não foi possível iniciar o acesso pelo Google.");
    },
    async recuperar(email) {
      await iniciar();
      const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:retorno+"?recuperar=1"});
      if(error) throw new Error(traduz(error.message));
    },
    async trocar(password) {
      const {error}=await sb.auth.updateUser({password});
      if(error) throw new Error(traduz(error.message));
    },
    async entrar(email, senha) {
      await iniciar();
      const { error } = await sb.auth.signInWithPassword({ email, password: senha });
      if (error) throw new Error(traduz(error.message));
    },
    async criar(nome, email, senha) {
      await iniciar();
      const { data, error } = await sb.auth.signUp({ email, password: senha, options:{emailRedirectTo:retorno,data:{full_name:nome}} });
      if (error) throw new Error(traduz(error.message));
      if (!data.session) throw new Error("Conta criada. Confirme pelo link enviado ao seu e-mail e depois use Entrar.");
      const r = await sb.from("perfis").insert({ id: data.user.id, nome });
      if (r.error) throw new Error("Conta criada, mas o nome não foi salvo. Tente salvar o nome de novo.");
    },
    async salvarNome(nome) {
      await iniciar();
      const { error } = await sb.from("perfis").upsert({ id: sessao.user.id, nome });
      if (error) throw new Error("Não foi possível salvar o nome.");
      meuNome = nome;
    },
    async sair() { await iniciar(); const {error}=await sb.auth.signOut({scope:"local"}); if(error) throw new Error("Não foi possível sair."); },
    async enviarArquivo(arq) {
      await iniciar();
      const caminho = sessao.user.id + "/" + Date.now() + "-" + limpa(arq.name);
      const { error } = await sb.storage.from("arquivos").upload(caminho, arq, { contentType: arq.type });
      if (error) throw new Error(/size|large/i.test(error.message) ? "O arquivo passa de 10 MB." : /mime|type/i.test(error.message) ? "Tipo de arquivo não aceito." : "Não foi possível enviar o arquivo.");
      const url = sb.storage.from("arquivos").getPublicUrl(caminho).data.publicUrl;
      return { path: caminho, nome: arq.name.slice(0, 120), tamanho: arq.size, tipo: arq.type, url };
    }
  };
})();
