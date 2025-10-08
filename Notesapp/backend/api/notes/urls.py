from django.urls import path
from . import views
urlpatterns = [
    path('notes/', views.NoteView.as_view()),
    path ('note/<int:pk>/', views.NoteDetailView.as_view()),
    path('register/', views.registerView.as_view()),
    path('login/', views.loginView.as_view()),
]