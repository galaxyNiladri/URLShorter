from rest_framework import serializers
from .models import URLStore

class UrlSerializer(serializers.ModelSerializer):
    class Meta:
        model = URLStore
        fields = '__all__'