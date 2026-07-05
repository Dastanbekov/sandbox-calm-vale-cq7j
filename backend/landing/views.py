from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework import serializers
from .models import LandingContent


class LandingView(APIView):
    def get(self, request):
        return Response({"message": "Hey, welcome to landing!"})


class LandingContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = LandingContent
        fields = '__all__'


class LandingContentView(APIView):
    def get(self, request):
        content = LandingContent.objects.first()
        if content is None:
            return Response(
                {"detail": "No landing content found."},
                status=status.HTTP_404_NOT_FOUND,
            )
        serializer = LandingContentSerializer(content)
        return Response(serializer.data)
