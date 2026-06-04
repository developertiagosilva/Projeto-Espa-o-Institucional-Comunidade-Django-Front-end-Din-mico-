from django.urls import path
from . import views

app_name = 'core'

urlpatterns = [
    # Rota para a página inicial
    path('', views.index, name='index'),
]