from django.shortcuts import render
from .serializers import NoteSerializers, UserSerializer
from rest_framework.views import APIView
from .models import Note
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate
# Create your views here.

class NoteView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        topic = Note.objects.all()
        serializer = NoteSerializers(topic, many = True)
        return Response(serializer.data)
    def post(self, request):
        serializer = NoteSerializers(data = request.data)
        if serializer.is_valid():
            serializer.save(owner = request.user)
            return Response({
                'message':'topic created successfully'
            }, status = status.HTTP_201_CREATED)
        return Response(serializer.errors)

class NoteDetailView(APIView):
    permission_classes = [IsAuthenticated]
    def put(self, request, pk):
        note = Note.objects.get(id = pk)
        serializer = NoteSerializers(data = request.data, instance = note)
        if serializer.is_valid():
            serializer.save(owner = request.user)
            return Response(
                {
                    'message':'note updated successfully'
                }, status = status.HTTP_200_OK
            )
        return Response(serializer.errors)
    
    def patch(self, request, pk):
        note = Note.objects.get(id = pk)
        serializer = NoteSerializers(data = request.data, instance = note, partial = True)
        if serializer.is_valid():
            serializer.save(owner = request.user)
            return Response({
                'message':'Note updated successfully'
            }, status=status.HTTP_200_OK)
        return Response(serializer.errors)
    
    def delete(self, request, pk):
        note = Note.objects.get(id = pk)
        note.delete()
        return Response({'message':'note deleted successfully'}, status = status.HTTP_404_NOT_FOUND)
    
class registerView(APIView):
    def post(self, request):
        serializer = UserSerializer(data = request.data)
        if serializer.is_valid():
            user = serializer.save()
            token, created = Token.objects.get_or_create(user = user)
            return Response({
                'username':user.username,
                'email':user.email,
                'token':token.key,
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors)
    
class loginView(APIView):
    permission_classes=[AllowAny]
    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')

        authenticated_user = authenticate(
            username = username,
            password = password
        )

        if authenticated_user:
            token, created = Token.objects.get_or_create(user = authenticated_user)
            return Response({
                'token':token.key,
                'user':{
                    'username':authenticated_user.username
                }
            }, status=status.HTTP_200_OK)
        else:
            return Response({'error':'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)