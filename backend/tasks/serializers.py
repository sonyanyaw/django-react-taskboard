from rest_framework import serializers

from .models import Task
from categories.models import Category
from categories.serializers import CategorySerializer


class TaskSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(),
        write_only=True,
        source='category'
    )

    class Meta:
        model = Task
        fields = ['id', 'title', 'description', 'category', 'category_id', 'priority', 'status', 'created_at', 'due_date']