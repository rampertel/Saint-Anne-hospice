from django.contrib import admin
from .models import News, Event, Subscriber

# Register News model
@admin.register(News)
class NewsAdmin(admin.ModelAdmin):
    list_display = ('title', 'date_published', 'publisher', 'created_at')  # Columns to display in the list view
    list_filter = ('date_published', 'publisher')  # Filters for the sidebar
    search_fields = ('title', 'description')  # Searchable fields
    ordering = ('-date_published',)  # Sort by date published (newest first)
    date_hierarchy = 'date_published'  # Date-based navigation
    list_per_page = 25  # Pagination

# Register Event model
@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ('title', 'date', 'publisher', 'created_at')  # Columns to display
    list_filter = ('date', 'publisher')  # Filters
    search_fields = ('title', 'description')  # Searchable fields
    ordering = ('-date',)  # Sort by event date
    date_hierarchy = 'date'  # Date-based navigation
    list_per_page = 25  # Pagination
    # Display image preview in the admin
    readonly_fields = ('image_preview',)
    
    def image_preview(self, obj):
        if obj.image:
            return '<img src="%s" style="max-height: 100px;" />' % obj.image.url
        return 'No Image'
    image_preview.allow_tags = True
    image_preview.short_description = 'Image Preview'

# Register Subscriber model
@admin.register(Subscriber)
class SubscriberAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'subscribed_at')  # Columns to display
    search_fields = ('name', 'email')  # Searchable fields
    ordering = ('-subscribed_at',)  # Sort by subscription date
    list_per_page = 25  # Pagination