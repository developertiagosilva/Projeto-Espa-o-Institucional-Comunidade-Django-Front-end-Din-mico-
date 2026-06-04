from django.contrib import admin

# Register your models here.
from .models import Comentario # Importa o modelo que criamos

# Registra o modelo na tela do Admin
admin.site.register(Comentario)