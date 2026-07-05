from django.contrib import admin
from .models import LandingContent


class LandingContentAdmin(admin.ModelAdmin):
    list_display = ('title', 'subtitle', 'date', 'location')
    fields = ('title', 'subtitle', 'description', 'date', 'location', 'image')


admin.site.register(LandingContent, LandingContentAdmin)
