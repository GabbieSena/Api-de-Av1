import express, {type Request,type Response } from 'express'
import cors from 'cors';

const app = express();
app.use(cors()); 
app.use(express.json());


interface Curso {
    id: number;
    nome: string;
}

interface MatriculaDTO {
    nome: string;
    email: string;
    cursoId: number;
}


const cursosDb: Curso[] = [
    { id: 1, nome: 'Análise e Desenvolvimento de Sistemas' },
    { id: 2, nome: 'Engenharia de Software' },
    { id: 3, nome: 'Banco de Dados' },
    {id: 4, nome: 'Ciência da Computação'}
];

const matriculasDb: MatriculaDTO[] = [];


app.get('/cursos', (req: Request, res: Response) => {
  
    setTimeout(() => res.status(200).json(cursosDb), 500);
});

//
app.get('/matricula', (req: Request, res: Response) => {
    res.status(405).json({ erro: 'Método não permitido. Use POST.' });
});

app.post('/matricula', (req: Request, res: Response): any => {
    const { nome, email, cursoId } = req.body as MatriculaDTO;


    if (!nome || nome.trim().length < 3) {
        return res.status(400).json({ erro: 'Nome inválido. Insira seu nome completo.' });
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        return res.status(400).json({ erro: 'E-mail inválido.' });
    }

    if (!cursoId || !cursosDb.find(c => c.id === cursoId)) {
        return res.status(400).json({ erro: 'Curso selecionado é inválido.' });
    }


    const novaMatricula: MatriculaDTO = { nome, email, cursoId };
    matriculasDb.push(novaMatricula);

    console.log('Nova matrícula recebida:', novaMatricula);


    return res.status(201).json({ 
        mensagem: 'Matrícula realizada com sucesso!',
        matricula: novaMatricula
    });
});


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
}
)
;