from django.shortcuts import render, redirect
from .models import Comentario # Importamos o nosso modelo

def index(request):
    # 1. SE O USUÁRIO ENVIOU O FORMULÁRIO:
    if request.method == 'POST':
        autor_recebido = request.POST.get('autor')
        texto_recebido = request.POST.get('texto')
        
        # Salva o novo comentário diretamente no banco de dados
        Comentario.objects.create(autor=autor_recebido, texto=texto_recebido)
        
        # Recarrega a página limpa para evitar reenvio duplicado ao atualizar
        return redirect('core:index')

    # 2. SE O USUÁRIO SÓ ESTÁ VISITANDO A PÁGINA:
    # Busca todos os comentários gravados no banco
    comentarios_do_banco = Comentario.objects.all()
    
    contexto = {
        'comentarios': comentarios_do_banco
    }
    
    return render(request, 'core/index.html', contexto)