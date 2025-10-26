from django.shortcuts import render
from rest_framework import generics

from .serializers import TaskSerializer
from .models import Task

# Create your views here.
class TaskListView(generics.ListCreateAPIView):
    serializer_class = TaskSerializer

    def get_queryset(self):
        queryset = Task.objects.all()
        status = self.request.query_params.get('status')
        category_id = self.request.query_params.get('category')

        if status in dict(Task.STATUS_CHOICES):
            queryset = queryset.filter(status=status)
        if category_id and category_id.isdigit():
            queryset = queryset.filter(category_id=category_id)

        return queryset
    

class TaskDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer
