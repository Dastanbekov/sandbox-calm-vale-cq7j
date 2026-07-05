from rest_framework import serializers

from .models import LandingContent


class MessageSerializer(serializers.Serializer):
    message = serializers.CharField()


class LandingContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = LandingContent
        fields = '__all__'
