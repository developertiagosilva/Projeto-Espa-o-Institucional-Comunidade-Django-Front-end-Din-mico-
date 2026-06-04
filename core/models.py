from django.db import models

# Create your models here.
from django.db import models

class Comentario(models.Model):
    # Campo para o nome de quem comentou (máximo de 100 caracteres)
    autor = models.CharField(max_length=100)
    
    # Campo para o texto do comentário (sem limite estrito de tamanho)
    texto = models.TextField()
    
    # Salva automaticamente a data e a hora em que o comentário foi criado
    data_criacao = models.DateTimeField(auto_now_add=True)

    # Configuração para organizar os comentários: os mais novos aparecem primeiro
    class Meta:
        ordering = ['-data_criacao']

    # Diz ao Django como exibir o comentário no painel de administração
    def __str__(self):
        return f"Comentário de {self.autor} em {self.data_criacao.strftime('%d/%m/%Y')}"