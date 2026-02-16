import { Subject } from '../types';

// ARQUIVO GERADO AUTOMATICAMENTE - NÃO EDITE MANUALMENTE SE QUISER ADICIONAR VÍDEOS LOCAIS
// Para adicionar vídeos:
// 1. Coloque os arquivos em public/videos/[Materia]/[Topico]/
// 2. Nomeie os arquivos como "01 Nome da Aula.mp4"
// 3. Rode "npm run generate-lessons"

export const subjects: Subject[] = [
  {
    "id": "fisica",
    "title": "Física",
    "description": "Estudo completo de Física para ensino médio e superior",
    "color": "#3B82F6",
    "topics": [
      {
        "id": "mecanica",
        "title": "Mecânica",
        "order": 2,
        "lessons": [
          {
            "id": "mec-01",
            "title": "Cinemática: Conceitos Básicos",
            "duration": 1450,
            "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
            "order": 1
          },
          {
            "id": "mec-02",
            "title": "Movimento Uniforme",
            "duration": 1320,
            "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
            "order": 2
          },
          {
            "id": "mec-03",
            "title": "Movimento Uniformemente Variado",
            "duration": 1680,
            "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
            "order": 3
          }
        ]
      },
      {
        "id": "termologia",
        "title": "Termologia",
        "order": 2,
        "lessons": [
          {
            "id": "fis-ter-1",
            "title": "Instruções para o Capítulo de Termologia",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/01%20Instru%C3%A7%C3%B5es%20para%20o%20Cap%C3%ADtulo%20de%20Termologia.mp4",
            "order": 1
          },
          {
            "id": "fis-ter-2",
            "title": "Energia Térmica e Temperatura",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/02%20Energia%20T%C3%A9rmica%20e%20Temperatura.mp4",
            "order": 2
          },
          {
            "id": "fis-ter-3",
            "title": "Estados de Organização Molecular",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/03%20Estados%20de%20Organiza%C3%A7%C3%A3o%20Molecular.mp4",
            "order": 3
          },
          {
            "id": "fis-ter-4",
            "title": "Transferência de Calor - Espontânea x Forçada",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/04%20Transfer%C3%AAncia%20de%20Calor%20-%20Espont%C3%A2nea%20x%20For%C3%A7ada.mp4",
            "order": 4
          },
          {
            "id": "fis-ter-5",
            "title": "Transferência Espontânea de Energia Térmica",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/05%20Transfer%C3%AAncia%20Espont%C3%A2nea%20de%20Energia%20T%C3%A9rmica.mp4",
            "order": 5
          },
          {
            "id": "fis-ter-6",
            "title": "Energia Térmica em Trânsito - Consolidação",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/06%20Energia%20T%C3%A9rmica%20em%20Tr%C3%A2nsito%20-%20Consolida%C3%A7%C3%A3o.mp4",
            "order": 6
          },
          {
            "id": "fis-ter-7",
            "title": "Absorção e Liberação de Energia - Consolidação",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/07%20Absor%C3%A7%C3%A3o%20e%20Libera%C3%A7%C3%A3o%20de%20Energia%20-%20Consolida%C3%A7%C3%A3o.mp4",
            "order": 7
          },
          {
            "id": "fis-ter-8",
            "title": "Equilíbrio Térmico, Calor Cedido e Calor Absorvido",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/08%20Equili%CC%81brio%20Te%CC%81rmico%2C%20Calor%20Cedido%20e%20Calor%20Absorvido.mp4",
            "order": 8
          },
          {
            "id": "fis-ter-9",
            "title": "Calor Específico",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/09%20Calor%20Espec%C3%ADfico.mp4",
            "order": 9
          },
          {
            "id": "fis-ter-10",
            "title": "Condutividade Térmica x Calor Específico (BrainWork)",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/10%20Condutividade%20T%C3%A9rmica%20x%20Calor%20Espec%C3%ADfico%20(BrainWork).mp4",
            "order": 10
          },
          {
            "id": "fis-ter-11",
            "title": "Capacidade Térmica",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/11%20Capacidade%20T%C3%A9rmica.mp4",
            "order": 11
          },
          {
            "id": "fis-ter-12",
            "title": "Fórmula do Calor",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/12%20Fo%CC%81rmula%20do%20Calor.mp4",
            "order": 12
          },
          {
            "id": "fis-ter-13",
            "title": "Calor Total Envolvido em Um Processo de Aquecimento Problema",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/13_Calor_Total_Envolvido_em_Um_Processo_de_Aquecimento_Problema.mp4",
            "order": 13
          },
          {
            "id": "fis-ter-14",
            "title": "Calor Total, Variável, Latente e Sensível com Massa BrainWork",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/14_Calor_Total%2C_Vari%C3%A1vel%2C_Latente_e_Sens%C3%ADvel_com_Massa_BrainWork.mp4",
            "order": 14
          },
          {
            "id": "fis-ter-15",
            "title": "Aquecimento da Água com Uso de Combustível (BrainWork)",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/15%20Aquecimento%20da%20%C3%81gua%20com%20Uso%20de%20Combust%C3%ADvel%20(BrainWork).mp4",
            "order": 15
          },
          {
            "id": "fis-ter-16",
            "title": "Propagação de Calor - Condução e Irradiação",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/16%20Propaga%C3%A7%C3%A3o%20de%20Calor%20-%20Condu%C3%A7%C3%A3o%20e%20Irradia%C3%A7%C3%A3o.mp4",
            "order": 16
          },
          {
            "id": "fis-ter-17",
            "title": "Propagação de Calor - Convecção",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/17%20Propaga%C3%A7%C3%A3o%20de%20Calor%20-%20Convec%C3%A7%C3%A3o.mp4",
            "order": 17
          },
          {
            "id": "fis-ter-18",
            "title": "Isolamento Térmico",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/18%20Isolamento%20T%C3%A9rmico.mp4",
            "order": 18
          },
          {
            "id": "fis-ter-19",
            "title": "Garrafa Térmica e Mecanismos de Isolamento",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/19%20Garrafa%20T%C3%A9rmica%20e%20Mecanismos%20de%20Isolamento.mp4",
            "order": 19
          },
          {
            "id": "fis-ter-20",
            "title": "Isolamento e Bloqueio do Frio (BrainWork)",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/20%20Isolamento%20e%20Bloqueio%20do%20Frio%20(BrainWork).mp4",
            "order": 20
          },
          {
            "id": "fis-ter-21",
            "title": "Mecanismos Fisiológicos de Termostase",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/21%20Mecanismos%20Fisiolo%CC%81gicos%20de%20Termostase.mp4",
            "order": 21
          },
          {
            "id": "fis-ter-22",
            "title": "Isolamento Térmico com Jornal (BrainWork)",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/22%20Isolamento%20T%C3%A9rmico%20com%20Jornal%20(BrainWork).mp4",
            "order": 22
          },
          {
            "id": "fis-ter-23",
            "title": "Casaco e Isolamento Térmico (BrainWork)",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/23%20Casaco%20e%20Isolamento%20T%C3%A9rmico%20(BrainWork).mp4",
            "order": 23
          },
          {
            "id": "fis-ter-24",
            "title": "Termômetro (Brainwork)",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/24%20Term%C3%B4metro%20(Brainwork).mp4",
            "order": 24
          },
          {
            "id": "fis-ter-25",
            "title": "Óleo Quente (BrainWork)",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/25%20%C3%93leo%20Quente%20(BrainWork).mp4",
            "order": 25
          },
          {
            "id": "fis-ter-26",
            "title": "Potência do Microondas (BrainWork)",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/26%20Pot%C3%AAncia%20do%20Microondas%20(BrainWork).mp4",
            "order": 26
          },
          {
            "id": "fis-ter-27",
            "title": "Fluxo de Calor e Condutividade Térmica (BrainWork)",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/27%20Fluxo%20de%20Calor%20e%20Condutividade%20Te%CC%81rmica%20(BrainWork).mp4",
            "order": 27
          },
          {
            "id": "fis-ter-28",
            "title": "A Absorção de Calor e as Cores (BrainWork)",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/28%20A%20Absor%C3%A7%C3%A3o%20de%20Calor%20e%20as%20Cores%20(BrainWork).mp4",
            "order": 28
          },
          {
            "id": "fis-ter-29",
            "title": "Jarra Preta x Jarra Branca Capacidade de Absorção de Ondas BrainWork",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/29_Jarra_Preta_x_Jarra_Branca_Capacidade_de_Absor%C3%A7%C3%A3o_de_Ondas_BrainWork.mp4",
            "order": 29
          },
          {
            "id": "fis-ter-30",
            "title": "Panelas e Condutividade Térmica (BrainWork)",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/30%20Panelas%20e%20Condutividade%20T%C3%A9rmica%20(BrainWork).mp4",
            "order": 30
          },
          {
            "id": "fis-ter-31",
            "title": "Sistema de Aquecimento Solar e Condutividade Térmica BrainWork",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/31_Sistema_de_Aquecimento_Solar_e_Condutividade_T%C3%A9rmica_BrainWork.mp4",
            "order": 31
          },
          {
            "id": "fis-ter-32",
            "title": "Aquecimento Solar, Reflexão e Isolamento Térmico BrainWork",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/32_Aquecimento_Solar%2C_Reflex%C3%A3o_e_Isolamento_T%C3%A9rmico_BrainWork.mp4",
            "order": 32
          },
          {
            "id": "fis-ter-33",
            "title": "Propriedades Térmicas da Água (BrainWork)",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/33%20Propriedades%20T%C3%A9rmicas%20da%20%C3%81gua%20(BrainWork).mp4",
            "order": 33
          },
          {
            "id": "fis-ter-34",
            "title": "Problema da Entrada de Água Fria e Saída de Água Quente BrainWork",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/34_Problema_da_Entrada_de_%C3%81gua_Fria_e_Sa%C3%ADda_de_%C3%81gua_Quente_BrainWork.mp4",
            "order": 34
          },
          {
            "id": "fis-ter-35",
            "title": "Correntes de Convecção no Ar Condicionado (BrainWork)",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/35%20Correntes%20de%20Convec%C3%A7%C3%A3o%20no%20Ar%20Condicionado%20(BrainWork).mp4",
            "order": 35
          },
          {
            "id": "fis-ter-36",
            "title": "Identificação da Formas de Propagação do Calor BrainWork",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/36_Identifica%C3%A7%C3%A3o_da_Formas_de_Propaga%C3%A7%C3%A3o_do_Calor_BrainWork.mp4",
            "order": 36
          },
          {
            "id": "fis-ter-37",
            "title": "Filtro de Barro e Perda de Energia Térmica",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/37%20Filtro%20de%20Barro%20e%20Perda%20de%20Energia%20T%C3%A9rmica.mp4",
            "order": 37
          },
          {
            "id": "fis-ter-38",
            "title": "Interpretação do Diagrama de Fases da Água (BrainWork)",
            "duration": 0,
            "videoUrl": "/videos/fisica/termologia/38%20Interpreta%C3%A7%C3%A3o%20do%20Diagrama%20de%20Fases%20da%20%C3%81gua%20(BrainWork).mp4",
            "order": 38
          }
        ]
      }
    ]
  },
  {
    "id": "matematica",
    "title": "Matemática",
    "description": "Fundamentos de Matemática do Ensino Médio",
    "color": "#10B981",
    "topics": [
      {
        "id": "algebra",
        "title": "Álgebra",
        "order": 1,
        "lessons": [
          {
            "id": "alg-01",
            "title": "Equações do 1º Grau",
            "duration": 1180,
            "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
            "order": 1
          },
          {
            "id": "alg-02",
            "title": "Equações do 2º Grau",
            "duration": 1420,
            "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
            "order": 2
          },
          {
            "id": "alg-03",
            "title": "Sistemas de Equações",
            "duration": 1560,
            "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
            "order": 3
          }
        ]
      },
      {
        "id": "geometria",
        "title": "Geometria",
        "order": 2,
        "lessons": [
          {
            "id": "geo-01",
            "title": "Geometria Plana: Triângulos",
            "duration": 1290,
            "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
            "order": 1
          },
          {
            "id": "geo-02",
            "title": "Teorema de Pitágoras",
            "duration": 980,
            "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
            "order": 2
          }
        ]
      }
    ]
  },
  {
    "id": "quimica",
    "title": "Química",
    "description": "Química Geral e Orgânica",
    "color": "#8B5CF6",
    "topics": [
      {
        "id": "atomistica",
        "title": "Atomística",
        "order": 1,
        "lessons": [
          {
            "id": "atom-01",
            "title": "Estrutura Atômica",
            "duration": 1350,
            "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4",
            "order": 1
          },
          {
            "id": "atom-02",
            "title": "Tabela Periódica",
            "duration": 1520,
            "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
            "order": 2
          }
        ]
      }
    ]
  },
  {
    "id": "historia",
    "title": "Historia",
    "description": "Curso de Historia",
    "color": "#6B7280",
    "topics": [
      {
        "id": "História Geral",
        "title": "História Geral",
        "order": 1,
        "lessons": [
          {
            "id": "his-his-11",
            "title": "Os Francos e as origens do Feudalismo Ocidenta",
            "duration": 0,
            "videoUrl": "/videos/historia/História Geral/11.%20Os%20Francos%20e%20as%20origens%20do%20Feudalismo%20Ocidenta.mp4",
            "order": 11
          }
        ]
      }
    ]
  },
  {
    "id": "Português",
    "title": "Português",
    "description": "Curso de Português",
    "color": "#6B7280",
    "topics": [
      {
        "id": "Compreensão Textual",
        "title": "Compreensão Textual",
        "order": 1,
        "lessons": [
          {
            "id": "por-com-1",
            "title": "Os gêneros textuais",
            "duration": 0,
            "videoUrl": "/videos/Português/Compreensão Textual/1%20-%20Os%20g%C3%AAneros%20textuais.mp4",
            "order": 1
          }
        ]
      }
    ]
  }
];

// Função para buscar uma matéria por ID
export function getSubjectById(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id);
}

// Função para buscar um assunto específico
export function getTopicById(subjectId: string, topicId: string) {
  const subject = getSubjectById(subjectId);
  return subject?.topics.find((t) => t.id === topicId);
}

// Função para buscar uma aula específica
export function getLessonById(subjectId: string, topicId: string, lessonId: string) {
  const topic = getTopicById(subjectId, topicId);
  return topic?.lessons.find((l) => l.id === lessonId);
}

// Função para obter todas as aulas de uma matéria
export function getAllLessonsForSubject(subjectId: string) {
  const subject = getSubjectById(subjectId);
  if (!subject) return [];

  return subject.topics.flatMap((topic) =>
    topic.lessons.map((lesson) => ({
      ...lesson,
      topicId: topic.id,
      topicTitle: topic.title,
    }))
  );
}
