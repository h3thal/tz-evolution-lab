export type QuestionItem = {
  id: number;
  title: string;
  status: QuestionStatus;
};

export type QuestionStatus = 'active' | 'locked' | 'done';